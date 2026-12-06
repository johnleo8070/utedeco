import { NextRequest } from 'next/server'
import nodemailer from 'nodemailer'
import { SITE_CONFIG } from '@/lib/site-config'

interface RateLimitEntry {
  count: number
  resetAt: number
}

const RATE_LIMIT_MAP = new Map<string, RateLimitEntry>()
const DEFAULT_WINDOW_MS = 10 * 60 * 1000
const DEFAULT_MAX_REQUESTS = 8
const GLOBAL_BURST_WINDOW_MS = 10 * 60 * 1000
const GLOBAL_BURST_MAX_REQUESTS = 25
const MAX_RATE_LIMIT_ENTRIES = 5000

const IP_TOKEN_PATTERN = /^[a-fA-F0-9:.]{3,64}$/

function normalizeIpCandidate(raw: string | null | undefined): string | null {
  if (!raw) return null
  const cleaned = raw.trim().replace(/^::ffff:/i, '').slice(0, 64)
  if (!cleaned || !IP_TOKEN_PATTERN.test(cleaned)) return null
  return cleaned
}

export function getClientIp(req: NextRequest): string {
  // Prefer edge/platform-set headers before falling back to X-Forwarded-For.
  const vercelIp = normalizeIpCandidate(req.headers.get('x-vercel-forwarded-for')?.split(',')[0])
  if (vercelIp) return vercelIp

  const cfIp = normalizeIpCandidate(req.headers.get('cf-connecting-ip'))
  if (cfIp) return cfIp

  const realIp = normalizeIpCandidate(req.headers.get('x-real-ip'))
  if (realIp) return realIp

  // For X-Forwarded-For, read the right-most proxy hop rather than index 0 so attackers cannot spoof IP headers.
  const forwardedFor = req.headers.get('x-forwarded-for')
  if (forwardedFor) {
    const parts = forwardedFor
      .split(',')
      .map((part) => normalizeIpCandidate(part))
      .filter((part): part is string => Boolean(part))
    if (parts.length > 0) {
      return parts[parts.length - 1]
    }
  }

  return 'local-client'
}

function pruneRateLimitStore(now: number): void {
  if (RATE_LIMIT_MAP.size < MAX_RATE_LIMIT_ENTRIES) return

  for (const [key, entry] of RATE_LIMIT_MAP.entries()) {
    if (now > entry.resetAt) {
      RATE_LIMIT_MAP.delete(key)
    }
  }

  while (RATE_LIMIT_MAP.size >= MAX_RATE_LIMIT_ENTRIES) {
    const oldestKey = RATE_LIMIT_MAP.keys().next().value
    if (!oldestKey) break
    RATE_LIMIT_MAP.delete(oldestKey)
  }
}

function consumeBucket(
  key: string,
  maxRequests: number,
  windowMs: number,
  now: number
): { allowed: boolean; retryAfterSec?: number } {
  const existing = RATE_LIMIT_MAP.get(key)

  if (!existing || now > existing.resetAt) {
    pruneRateLimitStore(now)
    RATE_LIMIT_MAP.set(key, { count: 1, resetAt: now + windowMs })
    return { allowed: true }
  }

  if (existing.count >= maxRequests) {
    return {
      allowed: false,
      retryAfterSec: Math.max(1, Math.ceil((existing.resetAt - now) / 1000)),
    }
  }

  existing.count += 1
  return { allowed: true }
}

export function checkRateLimit(
  req: NextRequest,
  scope: string,
  options?: { maxRequests?: number; windowMs?: number }
): { allowed: boolean; retryAfterSec?: number } {
  const now = Date.now()
  const ip = getClientIp(req)
  const maxRequests = options?.maxRequests ?? DEFAULT_MAX_REQUESTS
  const windowMs = options?.windowMs ?? DEFAULT_WINDOW_MS

  const globalBurst = consumeBucket(`global:${ip}`, GLOBAL_BURST_MAX_REQUESTS, GLOBAL_BURST_WINDOW_MS, now)
  if (!globalBurst.allowed) {
    return globalBurst
  }

  return consumeBucket(`${scope}:${ip}`, maxRequests, windowMs, now)
}

function extractHost(rawValue: string | null): string | null {
  if (!rawValue) return null
  const first = rawValue.split(',')[0]?.trim().toLowerCase()
  if (!first) return null
  return first.replace(/:\d+$/, '')
}

function getAllowedHostnames(req: NextRequest): Set<string> {
  const hosts = new Set<string>()
  const addHost = (host: string | null) => {
    if (!host) return
    hosts.add(host)
    if (host.startsWith('www.')) {
      hosts.add(host.slice(4))
    } else if (host.includes('.')) {
      hosts.add(`www.${host}`)
    }
  }

  addHost(extractHost(req.headers.get('host')))
  addHost(extractHost(req.headers.get('x-forwarded-host')))

  try {
    addHost(new URL(SITE_CONFIG.url).hostname.toLowerCase())
  } catch {
    // Ignore malformed optional env URL
  }

  if (process.env.NODE_ENV !== 'production') {
    hosts.add('localhost')
    hosts.add('127.0.0.1')
  }

  return hosts
}

export function verifySameOrigin(req: NextRequest): { ok: true } | { ok: false; error: string } {
  const secFetchSite = req.headers.get('sec-fetch-site')?.trim().toLowerCase()
  if (secFetchSite === 'cross-site') {
    return { ok: false, error: 'Cross-site form submissions are not permitted.' }
  }

  const allowedHosts = getAllowedHostnames(req)
  const originHeader = req.headers.get('origin')?.trim()
  if (originHeader && originHeader !== 'null') {
    try {
      const originUrl = new URL(originHeader)
      if (!allowedHosts.has(originUrl.hostname.toLowerCase())) {
        return { ok: false, error: 'Request origin is not authorized.' }
      }
      return { ok: true }
    } catch {
      return { ok: false, error: 'Malformed request origin header.' }
    }
  }

  const refererHeader = req.headers.get('referer')?.trim()
  if (refererHeader) {
    try {
      const refererUrl = new URL(refererHeader)
      if (!allowedHosts.has(refererUrl.hostname.toLowerCase())) {
        return { ok: false, error: 'Request referer is not authorized.' }
      }
    } catch {
      return { ok: false, error: 'Malformed request referer header.' }
    }
  }

  return { ok: true }
}

const PROTOTYPE_POLLUTION_KEYS = new Set(['__proto__', 'constructor', 'prototype'])

function hasUnsafeKeys(value: unknown, depth = 0): boolean {
  if (depth > 8 || !value || typeof value !== 'object') return false
  if (Array.isArray(value)) {
    return value.some((item) => hasUnsafeKeys(item, depth + 1))
  }
  for (const key of Object.keys(value)) {
    if (PROTOTYPE_POLLUTION_KEYS.has(key)) return true
    if (hasUnsafeKeys((value as Record<string, unknown>)[key], depth + 1)) return true
  }
  return false
}

async function readBoundedBodyBytes(
  req: NextRequest,
  maxBytes: number
): Promise<{ ok: true; bytes: Uint8Array } | { ok: false; status: number; error: string }> {
  const contentLengthHeader = req.headers.get('content-length')
  if (contentLengthHeader) {
    const declaredLength = Number(contentLengthHeader)
    if (Number.isFinite(declaredLength) && declaredLength > maxBytes) {
      return {
        ok: false,
        status: 413,
        error: 'Request payload exceeds the maximum allowed size.',
      }
    }
  }

  if (!req.body) {
    return { ok: false, status: 400, error: 'Empty request body.' }
  }

  const reader = req.body.getReader()
  const chunks: Uint8Array[] = []
  let totalBytes = 0

  try {
    while (true) {
      const { done, value } = await reader.read()
      if (done) break
      if (!value) continue

      totalBytes += value.byteLength
      if (totalBytes > maxBytes) {
        await reader.cancel().catch(() => {})
        return {
          ok: false,
          status: 413,
          error: 'Request payload exceeds the maximum allowed size.',
        }
      }
      chunks.push(value)
    }
  } catch {
    return { ok: false, status: 400, error: 'Unable to read request body.' }
  }

  const merged = new Uint8Array(totalBytes)
  let offset = 0
  for (const chunk of chunks) {
    merged.set(chunk, offset)
    offset += chunk.byteLength
  }

  return { ok: true, bytes: merged }
}

export async function readJsonBodySafe(
  req: NextRequest,
  maxBytes = 64 * 1024
): Promise<{ ok: true; data: Record<string, unknown> } | { ok: false; status: number; error: string }> {
  const contentType = req.headers.get('content-type')?.toLowerCase() || ''
  if (!contentType.includes('application/json')) {
    return { ok: false, status: 415, error: 'Content-Type must be application/json.' }
  }

  const bodyResult = await readBoundedBodyBytes(req, maxBytes)
  if (!bodyResult.ok) return bodyResult

  try {
    const rawText = new TextDecoder('utf-8', { fatal: true }).decode(bodyResult.bytes)
    const parsed: unknown = JSON.parse(rawText)
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed) || hasUnsafeKeys(parsed)) {
      return { ok: false, status: 400, error: 'Invalid request payload structure.' }
    }
    return { ok: true, data: parsed as Record<string, unknown> }
  } catch {
    return { ok: false, status: 400, error: 'Invalid JSON request payload.' }
  }
}

export async function readFormDataSafe(
  req: NextRequest,
  maxBytes: number
): Promise<{ ok: true; formData: FormData } | { ok: false; status: number; error: string }> {
  const contentType = req.headers.get('content-type')?.toLowerCase() || ''
  if (!contentType.includes('multipart/form-data')) {
    return { ok: false, status: 415, error: 'Content-Type must be multipart/form-data.' }
  }

  const bodyResult = await readBoundedBodyBytes(req, maxBytes)
  if (!bodyResult.ok) return bodyResult

  try {
    const cloneHeaders = new Headers()
    cloneHeaders.set('content-type', req.headers.get('content-type') || 'multipart/form-data')
    const boundedBuffer = Buffer.from(bodyResult.bytes)
    const syntheticRequest = new Request(req.url, {
      method: 'POST',
      headers: cloneHeaders,
      body: boundedBuffer,
    })
    const formData = await syntheticRequest.formData()
    return { ok: true, formData }
  } catch {
    return { ok: false, status: 400, error: 'Invalid multipart form submission format.' }
  }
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
  return value
    .replace(/\r\n/g, '\n')
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '')
    .trim()
    .slice(0, maxLength)
}

export function sanitizeHeaderValue(value: string, maxLength = 200): string {
  return value.replace(/[\r\n\0]/g, ' ').replace(/\s+/g, ' ').trim().slice(0, maxLength)
}

export function isValidEmail(email: string): boolean {
  if (!email || email.length > 254) return false
  if (/[\r\n<>(),;:\s]/.test(email)) return false
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)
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
  options: {
    maxFiles: number
    maxFileSizeBytes: number
    maxTotalBytes?: number
    allowPdf?: boolean
  }
): Promise<{ valid: true; attachments: ValidatedAttachment[] } | { valid: false; error: string }> {
  const nonEmptyFiles = files.filter((file) => file && file.size > 0)
  if (nonEmptyFiles.length > options.maxFiles) {
    return { valid: false, error: `Maximum ${options.maxFiles} files allowed.` }
  }

  const allowedTypes = options.allowPdf ? DOCUMENT_MIME_TYPES : IMAGE_MIME_TYPES
  const maxTotalBytes = options.maxTotalBytes ?? options.maxFiles * options.maxFileSizeBytes
  let totalAttachmentBytes = 0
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

    totalAttachmentBytes += file.size
    if (totalAttachmentBytes > maxTotalBytes) {
      const totalMb = Math.round(maxTotalBytes / (1024 * 1024))
      return {
        valid: false,
        error: `Combined attachment size cannot exceed ${totalMb}MB.`,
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

    const sharedTransportOptions = {
      connectionTimeout: 10_000,
      greetingTimeout: 10_000,
      socketTimeout: 15_000,
      disableFileAccess: true,
      disableUrlAccess: true,
    }

    const transporter = smtpHost
      ? nodemailer.createTransport({
          ...sharedTransportOptions,
          host: smtpHost,
          port: smtpPort,
          secure: smtpSecure,
          auth: {
            user: process.env.EMAIL_USER,
            pass: process.env.EMAIL_PASS,
          },
        })
      : nodemailer.createTransport({
          ...sharedTransportOptions,
          service: 'gmail',
          auth: {
            user: process.env.EMAIL_USER,
            pass: process.env.EMAIL_PASS,
          },
        })

    const fromAddress = sanitizeHeaderValue(process.env.EMAIL_FROM?.trim() || process.env.EMAIL_USER || '', 254)
    const toAddress = sanitizeHeaderValue(process.env.EMAIL_TO?.trim() || process.env.EMAIL_USER || '', 254)
    const safeReplyTo = options.replyTo && isValidEmail(options.replyTo) ? options.replyTo : undefined
    const safeSubject = sanitizeHeaderValue(options.subject, 180)

    await transporter.sendMail({
      from: `"Utedeco Global" <${fromAddress}>`,
      to: toAddress,
      replyTo: safeReplyTo,
      subject: safeSubject,
      html: options.html,
      attachments: options.attachments,
    })

    return { ok: true }
  } catch (err) {
    console.error(
      'Corporate email delivery failed:',
      err instanceof Error ? err.message : 'Unexpected SMTP transport error'
    )
    return {
      ok: false,
      status: 500,
      message: `Unable to send your submission right now. Please contact us directly at ${SITE_CONFIG.contact.email} or ${SITE_CONFIG.contact.phoneDisplay}.`,
    }
  }
}
