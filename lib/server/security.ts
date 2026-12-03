import { NextRequest } from 'next/server'
import nodemailer from 'nodemailer'
import { SITE_CONFIG } from '@/lib/site-config'

interface RateLimitEntry {
  count: number
  resetAt: number
}

const RATE_LIMIT_MAP = new Map<string, RateLimitEntry>()
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000
const RATE_LIMIT_MAX_REQUESTS = 10

export function getClientIp(req: NextRequest): string {
  const forwardedFor = req.headers.get('x-forwarded-for')
  if (forwardedFor) {
    return forwardedFor.split(',')[0]?.trim() || 'unknown'
  }
  return req.headers.get('x-real-ip') || 'unknown'
}

export function checkRateLimit(req: NextRequest, scope: string): { allowed: boolean; retryAfterSec?: number } {
  const now = Date.now()
  const key = `${scope}:${getClientIp(req)}`
  const existing = RATE_LIMIT_MAP.get(key)

  if (!existing || now > existing.resetAt) {
    RATE_LIMIT_MAP.set(key, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS })
    return { allowed: true }
  }

  if (existing.count >= RATE_LIMIT_MAX_REQUESTS) {
    return {
      allowed: false,
      retryAfterSec: Math.ceil((existing.resetAt - now) / 1000),
    }
  }

  existing.count += 1
  return { allowed: true }
}

export function escapeHtml(input: string): string {
  return input
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}

export function sanitizeText(value: unknown, maxLength = 2000): string {
  if (typeof value !== 'string') return ''
  return value.replace(/\r\n/g, '\n').trim().slice(0, maxLength)
}

export function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email) && email.length <= 254
}

export function isValidPhone(phone: string): boolean {
  const digits = phone.replace(/[^\d+]/g, '')
  return digits.length >= 7 && digits.length <= 20
}

export function isValidHttpUrl(value: string): boolean {
  if (!value) return true
  try {
    const parsed = new URL(value)
    return parsed.protocol === 'http:' || parsed.protocol === 'https:'
  } catch {
    return false
  }
}

export function validateSpamCheck(honeypot: unknown, formStartedAt: unknown): string | null {
  if (typeof honeypot === 'string' && honeypot.trim().length > 0) {
    return 'Submission rejected by spam filter.'
  }
  if (typeof formStartedAt === 'number' || typeof formStartedAt === 'string') {
    const startedMs = Number(formStartedAt)
    if (Number.isFinite(startedMs) && startedMs > 0) {
      const elapsed = Date.now() - startedMs
      if (elapsed < 1200) {
        return 'Please review your details briefly before submitting.'
      }
    }
  }
  return null
}

const IMAGE_MIME_TYPES = new Set(['image/jpeg', 'image/png', 'image/webp'])
const DOCUMENT_MIME_TYPES = new Set(['image/jpeg', 'image/png', 'image/webp', 'application/pdf'])

function matchesMagicBytes(buffer: Buffer, mime: string): boolean {
  if (buffer.length < 12) return false
  if (mime === 'image/jpeg') {
    return buffer[0] === 0xff && buffer[1] === 0xd8 && buffer[2] === 0xff
  }
  if (mime === 'image/png') {
    return (
      buffer[0] === 0x89 &&
      buffer[1] === 0x50 &&
      buffer[2] === 0x4e &&
      buffer[3] === 0x47
    )
  }
  if (mime === 'image/webp') {
    return (
      buffer.subarray(0, 4).toString('ascii') === 'RIFF' &&
      buffer.subarray(8, 12).toString('ascii') === 'WEBP'
    )
  }
  if (mime === 'application/pdf') {
    return buffer.subarray(0, 5).toString('ascii') === '%PDF-'
  }
  return false
}

export interface ValidatedAttachment {
  filename: string
  content: Buffer
  contentType: string
}

export async function validateUploadedFiles(
  files: File[],
  options: { maxFiles: number; maxFileSizeBytes: number; allowPdf?: boolean }
): Promise<{ valid: true; attachments: ValidatedAttachment[] } | { valid: false; error: string }> {
  const nonEmptyFiles = files.filter((file) => file && file.size > 0)
  if (nonEmptyFiles.length > options.maxFiles) {
    return { valid: false, error: `Maximum ${options.maxFiles} files allowed.` }
  }

  const allowedTypes = options.allowPdf ? DOCUMENT_MIME_TYPES : IMAGE_MIME_TYPES
  const attachments: ValidatedAttachment[] = []

  for (const file of nonEmptyFiles) {
    if (!allowedTypes.has(file.type)) {
      return {
        valid: false,
        error: options.allowPdf
          ? 'Only JPG, PNG, WebP, or PDF files are accepted.'
          : 'Only JPG, PNG, or WebP image files are accepted.',
      }
    }

    if (file.size > options.maxFileSizeBytes) {
      const maxMb = Math.round(options.maxFileSizeBytes / (1024 * 1024))
      return {
        valid: false,
        error: `Each file must be ${maxMb}MB or smaller.`,
      }
    }

    const buffer = Buffer.from(await file.arrayBuffer())
    if (!matchesMagicBytes(buffer, file.type)) {
      return {
        valid: false,
        error: `File "${sanitizeText(file.name, 80) || 'upload'}" failed file signature verification.`,
      }
    }

    const safeName = (file.name || 'attachment')
      .replace(/[^a-zA-Z0-9._-]/g, '_')
      .slice(0, 80)

    attachments.push({
      filename: safeName,
      content: buffer,
      contentType: file.type,
    })
  }

  return { valid: true, attachments }
}

export function isSmtpConfigured(): boolean {
  return Boolean(process.env.EMAIL_USER?.trim() && process.env.EMAIL_PASS?.trim())
}

export async function sendCorporateEmail(options: {
  subject: string
  replyTo?: string
  html: string
  attachments?: ValidatedAttachment[]
}): Promise<{ ok: true } | { ok: false; status: number; message: string }> {
  if (!isSmtpConfigured()) {
    return {
      ok: false,
      status: 503,
      message: `Email delivery is not configured yet on the server. Please reach us directly at ${SITE_CONFIG.contact.email} or ${SITE_CONFIG.contact.phoneDisplay}.`,
    }
  }

  try {
    const smtpHost = process.env.SMTP_HOST?.trim()
    const smtpPort = Number(process.env.SMTP_PORT || '465')
    const smtpSecure = process.env.SMTP_SECURE ? process.env.SMTP_SECURE === 'true' : smtpPort === 465

    const transporter = smtpHost
      ? nodemailer.createTransport({
          host: smtpHost,
          port: smtpPort,
          secure: smtpSecure,
          auth: {
            user: process.env.EMAIL_USER,
            pass: process.env.EMAIL_PASS,
          },
        })
      : nodemailer.createTransport({
          service: 'gmail',
          auth: {
            user: process.env.EMAIL_USER,
            pass: process.env.EMAIL_PASS,
          },
        })

    const fromAddress = process.env.EMAIL_FROM?.trim() || process.env.EMAIL_USER
    await transporter.sendMail({
      from: `"Utedeco Global" <${fromAddress}>`,
      to: process.env.EMAIL_TO || process.env.EMAIL_USER,
      replyTo: options.replyTo,
      subject: options.subject,
      html: options.html,
      attachments: options.attachments,
    })

    return { ok: true }
  } catch (err) {
    console.error('Corporate email delivery failed:', err)
    return {
      ok: false,
      status: 500,
      message: `Unable to send your submission right now. Please contact us directly at ${SITE_CONFIG.contact.email} or ${SITE_CONFIG.contact.phoneDisplay}.`,
    }
  }
}
