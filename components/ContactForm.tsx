'use client'

import { useState } from 'react'
import Link from 'next/link'
import { AlertCircle, CheckCircle2, Send } from 'lucide-react'
import { SITE_CONFIG } from '@/lib/site-config'

interface ContactFormProps {
  defaultCategory?: string
  propertyReference?: string
  compact?: boolean
}

export function ContactForm({
  defaultCategory = 'general',
  propertyReference = '',
  compact = false,
}: ContactFormProps) {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    service: defaultCategory,
    preferredContact: 'Phone or Email',
    consultationSchedule: '',
    propertyReference,
    message: '',
    privacyConsent: false,
    website_url: '',
  })
  const [formStartedAt] = useState(() => Date.now())
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle')
  const [feedback, setFeedback] = useState('')

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault()
    setStatus('submitting')
    setFeedback('')

    try {
      const response = await fetch('/api/send-contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...formData,
          formStartedAt,
        }),
      })
      const data = await response.json()

      if (!response.ok) {
        setStatus('error')
        setFeedback(data.error || 'Unable to submit your enquiry. Please check your entries.')
        return
      }

      setStatus('success')
      setFeedback(data.message || 'Your enquiry has been sent successfully.')
      setFormData((prev) => ({
        ...prev,
        fullName: '',
        email: '',
        phone: '',
        consultationSchedule: '',
        message: '',
        privacyConsent: false,
      }))
    } catch {
      setStatus('error')
      setFeedback('Network error while sending your enquiry. Please try again or call our office.')
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className={`bg-card border border-border rounded-lg ${compact ? 'p-6' : 'p-6 md:p-8'} space-y-5`}
      noValidate
    >
      <div className="hidden" aria-hidden="true">
        <label htmlFor="contact-website-url">Website</label>
        <input
          id="contact-website-url"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={formData.website_url}
          onChange={(e) => setFormData({ ...formData, website_url: e.target.value })}
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label htmlFor="contact-fullName" className="block text-sm font-medium text-foreground mb-1.5">
            Full Name <span className="text-destructive">*</span>
          </label>
          <input
            id="contact-fullName"
            type="text"
            required
            value={formData.fullName}
            onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
            placeholder="Your full name"
            className="w-full h-11 px-3.5 rounded-md border border-border bg-input text-sm text-foreground focus:outline-none focus:border-primary"
          />
        </div>

        <div>
          <label htmlFor="contact-email" className="block text-sm font-medium text-foreground mb-1.5">
            Email Address <span className="text-destructive">*</span>
          </label>
          <input
            id="contact-email"
            type="email"
            required
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            placeholder="you@example.com"
            className="w-full h-11 px-3.5 rounded-md border border-border bg-input text-sm text-foreground focus:outline-none focus:border-primary"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label htmlFor="contact-phone" className="block text-sm font-medium text-foreground mb-1.5">
            Phone Number <span className="text-destructive">*</span>
          </label>
          <input
            id="contact-phone"
            type="tel"
            required
            value={formData.phone}
            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
            placeholder="0703 000 0000"
            className="w-full h-11 px-3.5 rounded-md border border-border bg-input text-sm text-foreground focus:outline-none focus:border-primary"
          />
        </div>

        <div>
          <label htmlFor="contact-preferred" className="block text-sm font-medium text-foreground mb-1.5">
            Preferred Contact Method
          </label>
          <select
            id="contact-preferred"
            value={formData.preferredContact}
            onChange={(e) => setFormData({ ...formData, preferredContact: e.target.value })}
            className="w-full h-11 px-3.5 rounded-md border border-border bg-input text-sm text-foreground focus:outline-none focus:border-primary"
          >
            <option value="Phone or Email">Phone or Email</option>
            <option value="Video Call (Zoom / Meet)">Video Call (Zoom / Google Meet)</option>
            <option value="Abuja Office Meeting">Abuja Office Meeting</option>
            <option value="Phone Call">Phone Call</option>
            <option value="WhatsApp">WhatsApp</option>
            <option value="Email">Email</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label htmlFor="contact-service" className="block text-sm font-medium text-foreground mb-1.5">
            Enquiry Category <span className="text-destructive">*</span>
          </label>
          <select
            id="contact-service"
            value={formData.service}
            onChange={(e) => setFormData({ ...formData, service: e.target.value })}
            className="w-full h-11 px-3.5 rounded-md border border-border bg-input text-sm text-foreground focus:outline-none focus:border-primary"
          >
            {SITE_CONFIG.enquiryCategories.map((category) => (
              <option key={category.value} value={category.value}>
                {category.label}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="contact-schedule" className="block text-sm font-medium text-foreground mb-1.5">
            Preferred Consultation Time &amp; Timezone (Optional)
          </label>
          <input
            id="contact-schedule"
            type="text"
            value={formData.consultationSchedule}
            onChange={(e) => setFormData({ ...formData, consultationSchedule: e.target.value })}
            placeholder="e.g. Tuesdays 3:00 PM WAT / GMT"
            className="w-full h-11 px-3.5 rounded-md border border-border bg-input text-sm text-foreground focus:outline-none focus:border-primary"
          />
        </div>
      </div>

      {propertyReference && (
        <div>
          <label htmlFor="contact-propertyRef" className="block text-sm font-medium text-foreground mb-1.5">
            Property Reference
          </label>
          <input
            id="contact-propertyRef"
            type="text"
            readOnly
            value={formData.propertyReference}
            className="w-full h-11 px-3.5 rounded-md border border-border bg-muted text-sm text-foreground"
          />
        </div>
      )}

      <div>
        <label htmlFor="contact-message" className="block text-sm font-medium text-foreground mb-1.5">
          How Can We Assist You? <span className="text-destructive">*</span>
        </label>
        <textarea
          id="contact-message"
          rows={compact ? 4 : 5}
          required
          value={formData.message}
          onChange={(e) => setFormData({ ...formData, message: e.target.value })}
          placeholder="Share location preferences, project scope, timeline, or questions for our team..."
          className="w-full p-3.5 rounded-md border border-border bg-input text-sm text-foreground focus:outline-none focus:border-primary resize-y"
        />
      </div>

      <label className="flex items-start gap-2.5 text-xs text-muted-foreground cursor-pointer">
        <input
          type="checkbox"
          checked={formData.privacyConsent}
          onChange={(e) => setFormData({ ...formData, privacyConsent: e.target.checked })}
          className="mt-0.5 h-4 w-4 rounded border-border accent-primary"
        />
        <span>
          I consent to Utedeco Global (UTEDECO GLOBAL LIMITED) processing my enquiry details in accordance with the{' '}
          <Link href="/privacy" className="text-primary underline hover:text-primary/80">
            Privacy Policy
          </Link>
          .
        </span>
      </label>

      {feedback && (
        <div
          role="alert"
          className={`flex items-start gap-2.5 p-3.5 rounded-md border text-sm ${
            status === 'error'
              ? 'bg-red-50 border-red-200 text-red-900'
              : 'bg-emerald-50 border-emerald-200 text-emerald-950'
          }`}
        >
          {status === 'error' ? (
            <AlertCircle className="w-4 h-4 text-red-700 shrink-0 mt-0.5" aria-hidden="true" />
          ) : (
            <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" aria-hidden="true" />
          )}
          <span>{feedback}</span>
        </div>
      )}

      <button
        type="submit"
        disabled={status === 'submitting'}
        className="w-full md:w-auto min-h-[44px] inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-md bg-primary text-primary-foreground text-sm font-semibold hover:bg-primary/90 disabled:opacity-60 transition-colors"
      >
        <Send className="w-4 h-4" aria-hidden="true" />
        {status === 'submitting' ? 'Sending Enquiry...' : 'Submit Enquiry'}
      </button>
    </form>
  )
}
