import { NextRequest, NextResponse } from 'next/server'
import {
  checkRateLimit,
  escapeHtml,
  isValidEmail,
  isValidPhone,
  readFormDataSafe,
  sanitizeText,
  sendCorporateEmail,
  validateSpamCheck,
  validateUploadedFiles,
  verifySameOrigin,
} from '@/lib/server/security'

const MAX_IMAGES = 6
const MAX_IMAGE_BYTES = 5 * 1024 * 1024
const MAX_TOTAL_IMAGE_BYTES = 24 * 1024 * 1024
const MAX_MULTIPART_BYTES = 32 * 1024 * 1024

export async function POST(req: NextRequest) {
  const originCheck = verifySameOrigin(req)
  if (!originCheck.ok) {
    return NextResponse.json({ error: originCheck.error }, { status: 403 })
  }

  const limit = checkRateLimit(req, 'property-submission', { maxRequests: 4, windowMs: 15 * 60 * 1000 })
  if (!limit.allowed) {
    return NextResponse.json(
      { error: 'Too many submissions received. Please wait a few minutes before trying again.' },
      {
        status: 429,
        headers: limit.retryAfterSec ? { 'Retry-After': String(limit.retryAfterSec) } : undefined,
      }
    )
  }

  const parsed = await readFormDataSafe(req, MAX_MULTIPART_BYTES)
  if (!parsed.ok) {
    return NextResponse.json({ error: parsed.error }, { status: parsed.status })
  }
  const formData = parsed.formData

  const spamError = validateSpamCheck(formData.get('website_url'), formData.get('formStartedAt')?.toString())
  if (spamError) {
    return NextResponse.json({ error: spamError }, { status: 400 })
  }

  const fullName = sanitizeText(formData.get('fullName'), 120)
  const email = sanitizeText(formData.get('email'), 254).toLowerCase()
  const phone = sanitizeText(formData.get('phone'), 40)
  const whatsapp = sanitizeText(formData.get('whatsapp'), 40)
  const preferredContact = sanitizeText(formData.get('preferredContact'), 40)

  const propertyType = sanitizeText(formData.get('propertyType'), 80)
  const propertyLocation = sanitizeText(formData.get('propertyLocation'), 160)
  const state = sanitizeText(formData.get('state'), 80)
  const city = sanitizeText(formData.get('city'), 80)
  const address = sanitizeText(formData.get('address'), 300)
  const bedrooms = sanitizeText(formData.get('bedrooms'), 40)
  const condition = sanitizeText(formData.get('condition'), 80)
  const description = sanitizeText(formData.get('description'), 4000)
  const askingPrice = sanitizeText(formData.get('askingPrice'), 80)
  const expectedMarketValue = sanitizeText(formData.get('expectedMarketValue'), 80)
  const additionalInfo = sanitizeText(formData.get('additionalInfo'), 2000)
  const representation = sanitizeText(formData.get('representation'), 120)

  const accuracyConfirmed = formData.get('accuracyConfirmed') === 'true'
  const privacyConsent = formData.get('privacyConsent') === 'true'

  if (!fullName || !isValidEmail(email) || !isValidPhone(phone)) {
    return NextResponse.json(
      { error: 'Please complete your full name, valid email address, and phone number.' },
      { status: 400 }
    )
  }

  if (!propertyType || !propertyLocation || !state || !city || !description || !askingPrice) {
    return NextResponse.json(
      { error: 'Please complete all required property details and asking price.' },
      { status: 400 }
    )
  }

  if (!representation) {
    return NextResponse.json(
      { error: 'Please select your representation preference.' },
      { status: 400 }
    )
  }

  if (!accuracyConfirmed || !privacyConsent) {
    return NextResponse.json(
      { error: 'Please confirm property information accuracy and accept our Privacy Policy.' },
      { status: 400 }
    )
  }

  const rawFiles = formData.getAll('images').filter((entry): entry is File => entry instanceof File)
  const fileValidation = await validateUploadedFiles(rawFiles, {
    maxFiles: MAX_IMAGES,
    maxFileSizeBytes: MAX_IMAGE_BYTES,
    maxTotalBytes: MAX_TOTAL_IMAGE_BYTES,
    allowPdf: false,
  })

  if (!fileValidation.valid) {
    return NextResponse.json({ error: fileValidation.error }, { status: 400 })
  }

  const html = `
    <div style="font-family: Arial, sans-serif; max-width: 660px; margin: 0 auto; color: #141715;">
      <div style="background: #0B5D42; padding: 24px 28px; color: #FFFFFF;">
        <h1 style="margin: 0; font-size: 20px;">New Property Owner Submission</h1>
        <p style="margin: 6px 0 0; font-size: 13px; opacity: 0.85;">Pending Manual Verification by Utedeco Global (UTEDECO GLOBAL LIMITED)</p>
      </div>
      <div style="background: #FFFFFF; padding: 24px 28px; border: 1px solid #E5E4DF;">
        <h2 style="font-size: 16px; color: #0B5D42; margin: 0 0 10px;">Owner Contact</h2>
        <table style="width: 100%; border-collapse: collapse; font-size: 14px; margin-bottom: 18px;">
          <tr><td style="padding: 6px 0; font-weight: bold; width: 38%;">Full Name</td><td>${escapeHtml(fullName)}</td></tr>
          <tr><td style="padding: 6px 0; font-weight: bold;">Email</td><td>${escapeHtml(email)}</td></tr>
          <tr><td style="padding: 6px 0; font-weight: bold;">Phone</td><td>${escapeHtml(phone)}</td></tr>
          ${whatsapp ? `<tr><td style="padding: 6px 0; font-weight: bold;">WhatsApp</td><td>${escapeHtml(whatsapp)}</td></tr>` : ''}
          <tr><td style="padding: 6px 0; font-weight: bold;">Preferred Contact</td><td>${escapeHtml(preferredContact || 'Not specified')}</td></tr>
        </table>
        <h2 style="font-size: 16px; color: #0B5D42; margin: 0 0 10px;">Property Details</h2>
        <table style="width: 100%; border-collapse: collapse; font-size: 14px; margin-bottom: 18px;">
          <tr><td style="padding: 6px 0; font-weight: bold; width: 38%;">Property Type</td><td>${escapeHtml(propertyType)}</td></tr>
          <tr><td style="padding: 6px 0; font-weight: bold;">Location / District</td><td>${escapeHtml(propertyLocation)}</td></tr>
          <tr><td style="padding: 6px 0; font-weight: bold;">City / State</td><td>${escapeHtml(city)}, ${escapeHtml(state)}</td></tr>
          ${address ? `<tr><td style="padding: 6px 0; font-weight: bold;">Street Address</td><td>${escapeHtml(address)}</td></tr>` : ''}
          ${bedrooms ? `<tr><td style="padding: 6px 0; font-weight: bold;">Size / Bedrooms</td><td>${escapeHtml(bedrooms)}</td></tr>` : ''}
          ${condition ? `<tr><td style="padding: 6px 0; font-weight: bold;">Condition</td><td>${escapeHtml(condition)}</td></tr>` : ''}
          <tr><td style="padding: 6px 0; font-weight: bold;">Asking Price</td><td>${escapeHtml(askingPrice)}</td></tr>
          ${expectedMarketValue ? `<tr><td style="padding: 6px 0; font-weight: bold;">Expected Market Value</td><td>${escapeHtml(expectedMarketValue)}</td></tr>` : ''}
          <tr><td style="padding: 6px 0; font-weight: bold;">Representation</td><td>${escapeHtml(representation)}</td></tr>
          <tr><td style="padding: 6px 0; font-weight: bold;">Photos Attached</td><td>${fileValidation.attachments.length}</td></tr>
        </table>
        <p style="font-weight: bold; margin: 0 0 6px;">Description</p>
        <p style="margin: 0 0 14px; white-space: pre-wrap; line-height: 1.5;">${escapeHtml(description)}</p>
        ${additionalInfo ? `<p style="font-weight: bold; margin: 0 0 6px;">Additional Notes</p><p style="margin: 0; white-space: pre-wrap;">${escapeHtml(additionalInfo)}</p>` : ''}
      </div>
    </div>
  `

  const result = await sendCorporateEmail({
    subject: `Property Submission: ${propertyType} in ${city}, ${state} — ${fullName}`,
    replyTo: email,
    html,
    attachments: fileValidation.attachments,
  })

  if (!result.ok) {
    return NextResponse.json({ error: result.message }, { status: result.status })
  }

  return NextResponse.json({
    success: true,
    message:
      'Your property submission has been sent to Utedeco Global for verification review. Listings are published only after direct verification.',
  })
}
