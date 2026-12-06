import { NextRequest, NextResponse } from 'next/server'
import {
  checkRateLimit,
  escapeHtml,
  isValidEmail,
  isValidHttpUrl,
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

  const limit = checkRateLimit(req, 'affiliate', { maxRequests: 8, windowMs: 10 * 60 * 1000 })
  if (!limit.allowed) {
    return NextResponse.json(
      { error: 'Too many requests submitted recently. Please try again later.' },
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
  const dateOfBirth = sanitizeText(body.dateOfBirth, 40)
  const gender = sanitizeText(body.gender, 40)
  const phone = sanitizeText(body.phone, 40)
  const whatsapp = sanitizeText(body.whatsapp, 40)
  const email = sanitizeText(body.email, 254).toLowerCase()
  const address = sanitizeText(body.address, 250)
  const city = sanitizeText(body.city, 80)
  const state = sanitizeText(body.state, 80)
  const country = sanitizeText(body.country, 80)
  const occupation = sanitizeText(body.occupation, 120)
  const company = sanitizeText(body.company, 120)
  const experience = sanitizeText(body.experience, 60)
  const interests = Array.isArray(body.interests)
    ? body.interests.slice(0, 10).map((item) => sanitizeText(item, 80)).filter(Boolean).join(', ')
    : sanitizeText(body.interests, 240)
  const bankName = sanitizeText(body.bankName, 120)
  const accountName = sanitizeText(body.accountName, 120)
  const accountNumber = sanitizeText(body.accountNumber, 40)
  const heardAbout = sanitizeText(body.heardAbout, 80)
  const socialMedia = sanitizeText(body.socialMedia, 160)
  const website = sanitizeText(body.website, 200)

  if (!fullName || !isValidEmail(email) || !isValidPhone(phone) || !city || !state || !country || !occupation) {
    return NextResponse.json(
      { error: 'Please complete all required personal, location, and occupation fields.' },
      { status: 400 }
    )
  }

  if (website && !isValidHttpUrl(website)) {
    return NextResponse.json(
      { error: 'Website URL must start with http:// or https://.' },
      { status: 400 }
    )
  }

  const html = `
    <div style="font-family: Arial, sans-serif; max-width: 640px; margin: 0 auto; color: #141715;">
      <div style="background: #0B5D42; padding: 24px 28px; color: #FFFFFF;">
        <h1 style="margin: 0; font-size: 20px;">New Affiliate Application</h1>
        <p style="margin: 6px 0 0; font-size: 13px; opacity: 0.85;">Utedeco Global Affiliate Network</p>
      </div>
      <div style="background: #FFFFFF; padding: 24px 28px; border: 1px solid #E5E4DF;">
        <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
          <tr><td style="padding: 6px 0; font-weight: bold; width: 38%;">Full Name</td><td>${escapeHtml(fullName)}</td></tr>
          ${dateOfBirth ? `<tr><td style="padding: 6px 0; font-weight: bold;">Date of Birth</td><td>${escapeHtml(dateOfBirth)}</td></tr>` : ''}
          ${gender ? `<tr><td style="padding: 6px 0; font-weight: bold;">Gender</td><td>${escapeHtml(gender)}</td></tr>` : ''}
          <tr><td style="padding: 6px 0; font-weight: bold;">Email</td><td>${escapeHtml(email)}</td></tr>
          <tr><td style="padding: 6px 0; font-weight: bold;">Phone</td><td>${escapeHtml(phone)}</td></tr>
          ${whatsapp ? `<tr><td style="padding: 6px 0; font-weight: bold;">WhatsApp</td><td>${escapeHtml(whatsapp)}</td></tr>` : ''}
          ${address ? `<tr><td style="padding: 6px 0; font-weight: bold;">Address</td><td>${escapeHtml(address)}</td></tr>` : ''}
          <tr><td style="padding: 6px 0; font-weight: bold;">Location</td><td>${escapeHtml(city)}, ${escapeHtml(state)}, ${escapeHtml(country)}</td></tr>
          <tr><td style="padding: 6px 0; font-weight: bold;">Occupation</td><td>${escapeHtml(occupation)}</td></tr>
          ${company ? `<tr><td style="padding: 6px 0; font-weight: bold;">Company</td><td>${escapeHtml(company)}</td></tr>` : ''}
          ${experience ? `<tr><td style="padding: 6px 0; font-weight: bold;">Experience</td><td>${escapeHtml(experience)}</td></tr>` : ''}
          ${interests ? `<tr><td style="padding: 6px 0; font-weight: bold;">Interests</td><td>${escapeHtml(interests)}</td></tr>` : ''}
          ${bankName ? `<tr><td style="padding: 6px 0; font-weight: bold;">Bank Name</td><td>${escapeHtml(bankName)}</td></tr>` : ''}
          ${accountName ? `<tr><td style="padding: 6px 0; font-weight: bold;">Account Name</td><td>${escapeHtml(accountName)}</td></tr>` : ''}
          ${accountNumber ? `<tr><td style="padding: 6px 0; font-weight: bold;">Account Number</td><td>${escapeHtml(accountNumber)}</td></tr>` : ''}
          ${heardAbout ? `<tr><td style="padding: 6px 0; font-weight: bold;">Source</td><td>${escapeHtml(heardAbout)}</td></tr>` : ''}
          ${socialMedia ? `<tr><td style="padding: 6px 0; font-weight: bold;">Social Media</td><td>${escapeHtml(socialMedia)}</td></tr>` : ''}
          ${website ? `<tr><td style="padding: 6px 0; font-weight: bold;">Website</td><td>${escapeHtml(website)}</td></tr>` : ''}
        </table>
      </div>
    </div>
  `

  const result = await sendCorporateEmail({
    subject: `Utedeco Global Affiliate Application — ${fullName}`,
    replyTo: email,
    html,
  })

  if (!result.ok) {
    return NextResponse.json({ error: result.message }, { status: result.status })
  }

  return NextResponse.json({
    success: true,
    message: 'Your affiliate application has been received for review.',
  })
}
