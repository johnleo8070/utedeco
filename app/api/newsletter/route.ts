import { NextRequest, NextResponse } from 'next/server'
import {
  checkRateLimit,
  escapeHtml,
  isValidEmail,
  sanitizeText,
  sendCorporateEmail,
  validateSpamCheck,
} from '@/lib/server/security'

export async function POST(req: NextRequest) {
  const limit = checkRateLimit(req, 'newsletter')
  if (!limit.allowed) {
    return NextResponse.json({ error: 'Please try again later.' }, { status: 429 })
  }

  let body: Record<string, unknown>
  try {
    body = await req.json()
  } catch {
    return NextResponse.json({ error: 'Invalid request body.' }, { status: 400 })
  }

  const spamError = validateSpamCheck(body.website_url, body.formStartedAt)
  if (spamError) {
    return NextResponse.json({ error: spamError }, { status: 400 })
  }

  const email = sanitizeText(body.email, 254).toLowerCase()
  if (!isValidEmail(email)) {
    return NextResponse.json({ error: 'Please enter a valid email address.' }, { status: 400 })
  }

  const result = await sendCorporateEmail({
    subject: `Newsletter Subscription — ${email}`,
    replyTo: email,
    html: `<p style="font-family: Arial, sans-serif;">New newsletter subscriber from UTEDECO Properties footer: <strong>${escapeHtml(email)}</strong></p>`,
  })

  if (!result.ok) {
    return NextResponse.json({ error: result.message }, { status: result.status })
  }

  return NextResponse.json({
    success: true,
    message: 'Thank you for subscribing to UTEDECO Properties updates.',
  })
}
