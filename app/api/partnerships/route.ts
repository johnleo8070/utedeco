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

const MAX_DOCS = 3
const MAX_DOC_BYTES = 5 * 1024 * 1024
const MAX_TOTAL_DOC_BYTES = 12 * 1024 * 1024
const MAX_MULTIPART_BYTES = 16 * 1024 * 1024

export async function POST(req: NextRequest) {
  const originCheck = verifySameOrigin(req)
  if (!originCheck.ok) {
    return NextResponse.json({ error: originCheck.error }, { status: 403 })
  }

  const limit = checkRateLimit(req, 'partnerships', { maxRequests: 4, windowMs: 15 * 60 * 1000 })
  if (!limit.allowed) {
    return NextResponse.json(
      { error: 'Too many partnership applications submitted. Please try again shortly.' },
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

  const applicantName = sanitizeText(formData.get('applicantName'), 120)
  const organizationName = sanitizeText(formData.get('organizationName'), 160)
  const email = sanitizeText(formData.get('email'), 254).toLowerCase()
  const phone = sanitizeText(formData.get('phone'), 40)
  const category = sanitizeText(formData.get('category'), 120)
  const location = sanitizeText(formData.get('location'), 160)
  const experience = sanitizeText(formData.get('experience'), 120)
  const proposalDescription = sanitizeText(formData.get('proposalDescription'), 4000)

  const agreementConfirmed = formData.get('agreementConfirmed') === 'true'
  const privacyConsent = formData.get('privacyConsent') === 'true'

  if (!applicantName || !isValidEmail(email) || !isValidPhone(phone) || !category || !location) {
    return NextResponse.json(
      { error: 'Please complete all required applicant, category, and location fields.' },
      { status: 400 }
    )
  }

  if (!proposalDescription || proposalDescription.length < 20) {
    return NextResponse.json(
      { error: 'Please describe your partnership proposal or collaboration background (at least 20 characters).' },
      { status: 400 }
    )
  }

  if (!agreementConfirmed || !privacyConsent) {
    return NextResponse.json(
      { error: 'Please acknowledge the partnership review terms and Privacy Policy.' },
      { status: 400 }
    )
  }

  const rawDocs = formData.getAll('documents').filter((entry): entry is File => entry instanceof File)
  const fileValidation = await validateUploadedFiles(rawDocs, {
    maxFiles: MAX_DOCS,
    maxFileSizeBytes: MAX_DOC_BYTES,
    maxTotalBytes: MAX_TOTAL_DOC_BYTES,
    allowPdf: true,
  })

  if (!fileValidation.valid) {
    return NextResponse.json({ error: fileValidation.error }, { status: 400 })
  }

  const html = `
    <div style="font-family: Arial, sans-serif; max-width: 640px; margin: 0 auto; color: #141715;">
      <div style="background: #0B5D42; padding: 24px 28px; color: #FFFFFF;">
        <h1 style="margin: 0; font-size: 20px;">New Partnership Application</h1>
        <p style="margin: 6px 0 0; font-size: 13px; opacity: 0.85;">${escapeHtml(category)}</p>
      </div>
      <div style="background: #FFFFFF; padding: 24px 28px; border: 1px solid #E5E4DF;">
        <table style="width: 100%; border-collapse: collapse; font-size: 14px; margin-bottom: 18px;">
          <tr><td style="padding: 6px 0; font-weight: bold; width: 38%;">Applicant Name</td><td>${escapeHtml(applicantName)}</td></tr>
          ${organizationName ? `<tr><td style="padding: 6px 0; font-weight: bold;">Organization</td><td>${escapeHtml(organizationName)}</td></tr>` : ''}
          <tr><td style="padding: 6px 0; font-weight: bold;">Email</td><td>${escapeHtml(email)}</td></tr>
          <tr><td style="padding: 6px 0; font-weight: bold;">Phone</td><td>${escapeHtml(phone)}</td></tr>
          <tr><td style="padding: 6px 0; font-weight: bold;">Category</td><td>${escapeHtml(category)}</td></tr>
          <tr><td style="padding: 6px 0; font-weight: bold;">Location</td><td>${escapeHtml(location)}</td></tr>
          ${experience ? `<tr><td style="padding: 6px 0; font-weight: bold;">Experience / Track Record</td><td>${escapeHtml(experience)}</td></tr>` : ''}
          <tr><td style="padding: 6px 0; font-weight: bold;">Attached Documents</td><td>${fileValidation.attachments.length}</td></tr>
        </table>
        <p style="font-weight: bold; margin: 0 0 6px;">Proposal / Collaboration Scope</p>
        <p style="margin: 0; white-space: pre-wrap; line-height: 1.5;">${escapeHtml(proposalDescription)}</p>
      </div>
    </div>
  `

  const result = await sendCorporateEmail({
    subject: `Partnership Application (${category}) — ${applicantName}`,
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
      'Your partnership application has been submitted for evaluation. Submission does not automatically establish a formal agreement.',
  })
}
