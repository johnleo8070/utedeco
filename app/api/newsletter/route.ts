import { NextRequest, NextResponse } from 'next/server'
import {
  checkRateLimit,
  escapeHtml,
  isValidEmail,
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

  const limit = checkRateLimit(req, 'newsletter', { maxRequests: 5, windowMs: 10 * 60 * 1000 })
  if (!limit.allowed) {
    return NextResponse.json(
      { error: 'Please try again later.' },
      {
        status: 429,
        headers: limit.retryAfterSec ? { 'Retry-After': String(limit.retryAfterSec) } : undefined,
      }
    )
  }

  const parsed = await readJsonBodySafe(req, 16 * 1024)
  if (!parsed.ok) {
    return NextResponse.json({ error: parsed.error }, { status: parsed.status })
  }
  const body = parsed.data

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
    html: `<p style="font-family: Arial, sans-serif;">New newsletter subscriber from Utedeco Global footer: <strong>${escapeHtml(email)}</strong></p>`,
  })

  if (!result.ok) {
    return NextResponse.json({ error: result.message }, { status: result.status })
  }

  return NextResponse.json({
    success: true,
    message: 'Thank you for subscribing to Utedeco Global updates.',
  })
}
