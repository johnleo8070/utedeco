import { NextRequest, NextResponse } from 'next/server'
import { SITE_CONFIG } from '@/lib/site-config'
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

const CATEGORY_MAP = new Map<string, string>(
  SITE_CONFIG.enquiryCategories.map((c) => [c.value, c.label])
)

export async function POST(req: NextRequest) {
  const originCheck = verifySameOrigin(req)
  if (!originCheck.ok) {
    return NextResponse.json({ error: originCheck.error }, { status: 403 })
  }

  const limit = checkRateLimit(req, 'contact', { maxRequests: 8, windowMs: 10 * 60 * 1000 })
  if (!limit.allowed) {
    return NextResponse.json(
      { error: 'Too many enquiries submitted recently. Please wait a few minutes and try again.' },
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
  const email = sanitizeText(body.email, 254).toLowerCase()
  const phone = sanitizeText(body.phone, 40)
  const service = sanitizeText(body.service || 'general', 80)
  const preferredContact = sanitizeText(body.preferredContact || 'Email or Phone', 60)
  const consultationSchedule = sanitizeText(body.consultationSchedule, 120)
  const propertyReference = sanitizeText(body.propertyReference, 160)
  const message = sanitizeText(body.message, 4000)
  const privacyConsent = body.privacyConsent === true

  if (!fullName || fullName.length < 2) {
    return NextResponse.json({ error: 'Please enter your full name.' }, { status: 400 })
  }
  if (!isValidEmail(email)) {
    return NextResponse.json({ error: 'Please provide a valid email address.' }, { status: 400 })
  }
  if (!isValidPhone(phone)) {
    return NextResponse.json({ error: 'Please provide a valid phone number.' }, { status: 400 })
  }
  if (!message || message.length < 10) {
    return NextResponse.json(
      { error: 'Please provide brief details about your enquiry (at least 10 characters).' },
      { status: 400 }
    )
  }
  if (!privacyConsent) {
    return NextResponse.json(
      { error: 'Please confirm that you agree to our Privacy Policy before submitting.' },
      { status: 400 }
    )
  }

  const categoryLabel = CATEGORY_MAP.get(service) || service || 'General Enquiry'

  const html = `
    <div style="font-family: Arial, sans-serif; max-width: 620px; margin: 0 auto; color: #141715;">
      <div style="background: #0B5D42; padding: 24px 28px; color: #FFFFFF;">
        <h1 style="margin: 0; font-size: 20px;">New Corporate Enquiry — ${escapeHtml(categoryLabel)}</h1>
        <p style="margin: 6px 0 0; font-size: 13px; opacity: 0.85;">Utedeco Global (UTEDECO GLOBAL LIMITED)</p>
      </div>
      <div style="background: #FFFFFF; padding: 24px 28px; border: 1px solid #E5E4DF;">
        <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
          <tr><td style="padding: 8px 0; font-weight: bold; width: 36%;">Full Name</td><td style="padding: 8px 0;">${escapeHtml(fullName)}</td></tr>
          <tr><td style="padding: 8px 0; font-weight: bold;">Email</td><td style="padding: 8px 0;">${escapeHtml(email)}</td></tr>
          <tr><td style="padding: 8px 0; font-weight: bold;">Phone</td><td style="padding: 8px 0;">${escapeHtml(phone)}</td></tr>
          <tr><td style="padding: 8px 0; font-weight: bold;">Category</td><td style="padding: 8px 0;">${escapeHtml(categoryLabel)}</td></tr>
          <tr><td style="padding: 8px 0; font-weight: bold;">Preferred Contact</td><td style="padding: 8px 0;">${escapeHtml(preferredContact)}</td></tr>
          ${
            consultationSchedule
              ? `<tr><td style="padding: 8px 0; font-weight: bold;">Preferred Schedule</td><td style="padding: 8px 0;">${escapeHtml(consultationSchedule)}</td></tr>`
              : ''
          }
          ${
            propertyReference
              ? `<tr><td style="padding: 8px 0; font-weight: bold;">Property / Ref</td><td style="padding: 8px 0;">${escapeHtml(propertyReference)}</td></tr>`
              : ''
          }
        </table>
        <div style="margin-top: 20px; padding-top: 16px; border-top: 1px solid #E5E4DF;">
          <p style="font-weight: bold; margin: 0 0 8px;">Message</p>
          <p style="margin: 0; white-space: pre-wrap; line-height: 1.55;">${escapeHtml(message)}</p>
        </div>
      </div>
    </div>
  `

  const result = await sendCorporateEmail({
    subject: `Utedeco Global Enquiry: ${categoryLabel} — ${fullName}`,
    replyTo: email,
    html,
  })

  if (!result.ok) {
    return NextResponse.json({ error: result.message }, { status: result.status })
  }

  return NextResponse.json({
    success: true,
    message: 'Your enquiry has been received by Utedeco Global (UTEDECO GLOBAL LIMITED). Our team will respond shortly.',
  })
}
