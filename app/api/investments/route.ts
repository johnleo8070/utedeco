import { NextRequest, NextResponse } from 'next/server'
import {
  checkRateLimit,
  escapeHtml,
  isValidEmail,
  isValidPhone,
  readJsonBodySafe,
  sanitizeText,
  sendCorporateEmail,
  validateSpamCheck,
  verifySameOrigin,
} from '@/lib/server/security'

export async function POST(req: NextRequest) {
  const originCheck = verifySameOrigin(req)
  if (!originCheck.ok) {
    return NextResponse.json({ error: originCheck.error }, { status: 403 })
  }

  const limit = checkRateLimit(req, 'investments', { maxRequests: 8, windowMs: 10 * 60 * 1000 })
  if (!limit.allowed) {
    return NextResponse.json(
      { error: 'Too many investor requests submitted recently. Please wait a few minutes and try again.' },
      {
        status: 429,
        headers: limit.retryAfterSec ? { 'Retry-After': String(limit.retryAfterSec) } : undefined,
      }
    )
  }

  const parsed = await readJsonBodySafe(req, 64 * 1024)
  if (!parsed.ok) {
    return NextResponse.json({ error: parsed.error }, { status: parsed.status })
  }
  const body = parsed.data

  const spamError = validateSpamCheck(body.website_url, body.formStartedAt)
  if (spamError) {
    return NextResponse.json({ error: spamError }, { status: 400 })
  }

  const fullName = sanitizeText(body.fullName, 120)
  const organization = sanitizeText(body.organization, 160)
  const email = sanitizeText(body.email, 254).toLowerCase()
  const phone = sanitizeText(body.phone, 40)
  const jurisdiction = sanitizeText(body.jurisdiction, 120)
  const investorType = sanitizeText(body.investorType, 120)
  const interestArea = sanitizeText(body.interestArea, 160)
  const requestedBrief = sanitizeText(body.requestedBrief, 160)
  const consultationPreference = sanitizeText(body.consultationPreference, 120)
  const preferredSchedule = sanitizeText(body.preferredSchedule, 120)
  const message = sanitizeText(body.message, 4000)
  const privacyConsent = body.privacyConsent === true

  if (!fullName || fullName.length < 2) {
    return NextResponse.json({ error: 'Please provide your full name.' }, { status: 400 })
  }
  if (!isValidEmail(email)) {
    return NextResponse.json({ error: 'Please provide a valid email address.' }, { status: 400 })
  }
  if (!isValidPhone(phone)) {
    return NextResponse.json({ error: 'Please provide a valid telephone or WhatsApp number.' }, { status: 400 })
  }
  if (!jurisdiction || !investorType || !interestArea) {
    return NextResponse.json(
      { error: 'Please select your jurisdiction, investor profile, and area of interest.' },
      { status: 400 }
    )
  }
  if (!message || message.length < 15) {
    return NextResponse.json(
      { error: 'Please outline your investment mandate or questions (at least 15 characters).' },
      { status: 400 }
    )
  }
  if (!privacyConsent) {
    return NextResponse.json(
      { error: 'Please confirm your agreement to the Privacy Policy before submitting.' },
      { status: 400 }
    )
  }

  const html = `
    <div style="font-family: Arial, sans-serif; max-width: 640px; margin: 0 auto; color: #141715;">
      <div style="background: #0B5D42; padding: 24px 28px; color: #FFFFFF;">
        <h1 style="margin: 0; font-size: 20px;">Investor Relations Enquiry — ${escapeHtml(investorType)}</h1>
        <p style="margin: 6px 0 0; font-size: 13px; opacity: 0.85;">Utedeco Global (UTEDECO GLOBAL LIMITED)</p>
      </div>
      <div style="background: #FFFFFF; padding: 24px 28px; border: 1px solid #E5E4DF;">
        <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
          <tr><td style="padding: 7px 0; font-weight: bold; width: 38%;">Full Name</td><td>${escapeHtml(fullName)}</td></tr>
          ${organization ? `<tr><td style="padding: 7px 0; font-weight: bold;">Organization / Fund</td><td>${escapeHtml(organization)}</td></tr>` : ''}
          <tr><td style="padding: 7px 0; font-weight: bold;">Email</td><td>${escapeHtml(email)}</td></tr>
          <tr><td style="padding: 7px 0; font-weight: bold;">Phone / WhatsApp</td><td>${escapeHtml(phone)}</td></tr>
          <tr><td style="padding: 7px 0; font-weight: bold;">Jurisdiction</td><td>${escapeHtml(jurisdiction)}</td></tr>
          <tr><td style="padding: 7px 0; font-weight: bold;">Investor Profile</td><td>${escapeHtml(investorType)}</td></tr>
          <tr><td style="padding: 7px 0; font-weight: bold;">Interest Area</td><td>${escapeHtml(interestArea)}</td></tr>
          ${requestedBrief ? `<tr><td style="padding: 7px 0; font-weight: bold;">Requested Document / Brief</td><td>${escapeHtml(requestedBrief)}</td></tr>` : ''}
          ${consultationPreference ? `<tr><td style="padding: 7px 0; font-weight: bold;">Consultation Format</td><td>${escapeHtml(consultationPreference)}</td></tr>` : ''}
          ${preferredSchedule ? `<tr><td style="padding: 7px 0; font-weight: bold;">Preferred Date / Timezone</td><td>${escapeHtml(preferredSchedule)}</td></tr>` : ''}
        </table>
        <div style="margin-top: 20px; padding-top: 16px; border-top: 1px solid #E5E4DF;">
          <p style="font-weight: bold; margin: 0 0 8px;">Mandate Overview &amp; Questions</p>
          <p style="margin: 0; white-space: pre-wrap; line-height: 1.55;">${escapeHtml(message)}</p>
        </div>
      </div>
    </div>
  `

  const result = await sendCorporateEmail({
    subject: `Investor Relations Enquiry (${investorType}) — ${fullName}`,
    replyTo: email,
    html,
  })

  if (!result.ok) {
    return NextResponse.json({ error: result.message }, { status: result.status })
  }

  return NextResponse.json({
    success: true,
    message:
      'Your investor relations enquiry and briefing request have been logged. A senior advisor at Utedeco Global will respond shortly.',
  })
}
