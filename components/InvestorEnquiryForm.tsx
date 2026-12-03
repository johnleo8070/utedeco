'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { AlertCircle, CheckCircle2, Send } from 'lucide-react'

const JURISDICTIONS = [
  'Nigeria',
  'United Kingdom',
  'United States / Canada',
  'European Union / Switzerland',
  'Middle East / UAE',
  'Other International Location',
]

const INVESTOR_TYPES = [
  'Private / High-Net-Worth Investor',
  'Diaspora Investor',
  'International Institutional Partner / Fund',
  'Cooperative Society / Staff Association',
  'Corporate Organization / Family Office',
]

const INTEREST_AREAS = [
  'Direct Property & Land Acquisition',
  'Joint-Venture Development Participation',
  'Build-to-Hold / Portfolio Management',
  'Corporate & Cooperative Housing Supply',
  'Due Diligence & Feasibility Advisory',
]

const CONSULTATION_FORMATS = [
  'Video Consultation (Zoom / Google Meet)',
  'Abuja Head Office Meeting',
  'Email Briefing & Written Dossier Only',
  'Telephone / WhatsApp Advisory Call',
]

interface InvestorEnquiryFormProps {
  selectedBrief?: string
}

export function InvestorEnquiryForm({ selectedBrief = '' }: InvestorEnquiryFormProps) {
  const [formStartedAt] = useState(() => Date.now())
  const [websiteUrl, setWebsiteUrl] = useState('')
  const [fields, setFields] = useState({
    fullName: '',
    organization: '',
    email: '',
    phone: '',
    jurisdiction: JURISDICTIONS[0],
    investorType: INVESTOR_TYPES[0],
    interestArea: INTEREST_AREAS[0],
    requestedBrief: selectedBrief,
    consultationPreference: CONSULTATION_FORMATS[0],
    preferredSchedule: '',
    message: '',
    privacyConsent: false,
  })
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle')
  const [feedback, setFeedback] = useState('')

  useEffect(() => {
    if (selectedBrief) {
      setFields((prev) => ({ ...prev, requestedBrief: selectedBrief }))
    }
  }, [selectedBrief])

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault()
    setStatus('submitting')
    setFeedback('')

    try {
      const res = await fetch('/api/investments', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...fields,
          website_url: websiteUrl,
          formStartedAt,
        }),
      })
      const data = await res.json()

      if (!res.ok) {
        setStatus('error')
        setFeedback(data.error || 'Unable to submit investor enquiry.')
        return
      }

      setStatus('success')
      setFeedback(data.message || 'Your investor enquiry has been submitted.')
      setFields((prev) => ({
        ...prev,
        fullName: '',
        organization: '',
        email: '',
        phone: '',
        preferredSchedule: '',
        message: '',
        privacyConsent: false,
      }))
    } catch {
      setStatus('error')
      setFeedback('Network error submitting your enquiry. Please try again or reach our Abuja office directly.')
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-card border border-border rounded-lg p-6 md:p-8 space-y-5"
      noValidate
    >
      <div className="hidden" aria-hidden="true">
        <label htmlFor="investor-website-url">Website</label>
        <input
          id="investor-website-url"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={websiteUrl}
          onChange={(e) => setWebsiteUrl(e.target.value)}
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label htmlFor="inv-name" className="block text-sm font-medium text-foreground mb-1.5">
            Full Name <span className="text-destructive">*</span>
          </label>
          <input
            id="inv-name"
            type="text"
            required
            value={fields.fullName}
            onChange={(e) => setFields({ ...fields, fullName: e.target.value })}
            placeholder="Your full name"
            className="w-full h-11 px-3.5 rounded-md border border-border bg-input text-sm text-foreground focus:outline-none focus:border-primary"
          />
        </div>
        <div>
          <label htmlFor="inv-org" className="block text-sm font-medium text-foreground mb-1.5">
            Organization / Cooperative / Firm (Optional)
          </label>
          <input
            id="inv-org"
            type="text"
            value={fields.organization}
            onChange={(e) => setFields({ ...fields, organization: e.target.value })}
            placeholder="Company, family office, or cooperative name"
            className="w-full h-11 px-3.5 rounded-md border border-border bg-input text-sm text-foreground focus:outline-none focus:border-primary"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label htmlFor="inv-email" className="block text-sm font-medium text-foreground mb-1.5">
            Email Address <span className="text-destructive">*</span>
          </label>
          <input
            id="inv-email"
            type="email"
            required
            value={fields.email}
            onChange={(e) => setFields({ ...fields, email: e.target.value })}
            placeholder="investor@organization.com"
            className="w-full h-11 px-3.5 rounded-md border border-border bg-input text-sm text-foreground focus:outline-none focus:border-primary"
          />
        </div>
        <div>
          <label htmlFor="inv-phone" className="block text-sm font-medium text-foreground mb-1.5">
            Telephone / WhatsApp (Include Country Code) <span className="text-destructive">*</span>
          </label>
          <input
            id="inv-phone"
            type="tel"
            required
            value={fields.phone}
            onChange={(e) => setFields({ ...fields, phone: e.target.value })}
            placeholder="+234 703 000 0000 or +44 ..."
            className="w-full h-11 px-3.5 rounded-md border border-border bg-input text-sm text-foreground focus:outline-none focus:border-primary"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label htmlFor="inv-jurisdiction" className="block text-sm font-medium text-foreground mb-1.5">
            Current Location / Jurisdiction <span className="text-destructive">*</span>
          </label>
          <select
            id="inv-jurisdiction"
            value={fields.jurisdiction}
            onChange={(e) => setFields({ ...fields, jurisdiction: e.target.value })}
            className="w-full h-11 px-3.5 rounded-md border border-border bg-input text-sm text-foreground focus:outline-none focus:border-primary"
          >
            {JURISDICTIONS.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="inv-type" className="block text-sm font-medium text-foreground mb-1.5">
            Investor Profile <span className="text-destructive">*</span>
          </label>
          <select
            id="inv-type"
            value={fields.investorType}
            onChange={(e) => setFields({ ...fields, investorType: e.target.value })}
            className="w-full h-11 px-3.5 rounded-md border border-border bg-input text-sm text-foreground focus:outline-none focus:border-primary"
          >
            {INVESTOR_TYPES.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label htmlFor="inv-interest" className="block text-sm font-medium text-foreground mb-1.5">
            Investment Structure / Interest <span className="text-destructive">*</span>
          </label>
          <select
            id="inv-interest"
            value={fields.interestArea}
            onChange={(e) => setFields({ ...fields, interestArea: e.target.value })}
            className="w-full h-11 px-3.5 rounded-md border border-border bg-input text-sm text-foreground focus:outline-none focus:border-primary"
          >
            {INTEREST_AREAS.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="inv-brief" className="block text-sm font-medium text-foreground mb-1.5">
            Brief / Corporate Document Request (Optional)
          </label>
          <input
            id="inv-brief"
            type="text"
            value={fields.requestedBrief}
            onChange={(e) => setFields({ ...fields, requestedBrief: e.target.value })}
            placeholder="e.g. Corporate Profile & Investment Overview Brief"
            className="w-full h-11 px-3.5 rounded-md border border-border bg-input text-sm text-foreground focus:outline-none focus:border-primary"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label htmlFor="inv-format" className="block text-sm font-medium text-foreground mb-1.5">
            Preferred Consultation Format
          </label>
          <select
            id="inv-format"
            value={fields.consultationPreference}
            onChange={(e) => setFields({ ...fields, consultationPreference: e.target.value })}
            className="w-full h-11 px-3.5 rounded-md border border-border bg-input text-sm text-foreground focus:outline-none focus:border-primary"
          >
            {CONSULTATION_FORMATS.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="inv-schedule" className="block text-sm font-medium text-foreground mb-1.5">
            Preferred Date / Time Window &amp; Timezone (Optional)
          </label>
          <input
            id="inv-schedule"
            type="text"
            value={fields.preferredSchedule}
            onChange={(e) => setFields({ ...fields, preferredSchedule: e.target.value })}
            placeholder="e.g. Weekdays 2:00 PM GMT / WAT"
            className="w-full h-11 px-3.5 rounded-md border border-border bg-input text-sm text-foreground focus:outline-none focus:border-primary"
          />
        </div>
      </div>

      <div>
        <label htmlFor="inv-message" className="block text-sm font-medium text-foreground mb-1.5">
          Investment Objectives, Capital Horizon &amp; Questions <span className="text-destructive">*</span>
        </label>
        <textarea
          id="inv-message"
          rows={4}
          required
          value={fields.message}
          onChange={(e) => setFields({ ...fields, message: e.target.value })}
          placeholder="Outline your preferred asset class, capital horizon, due diligence questions, or consultation goals..."
          className="w-full p-3.5 rounded-md border border-border bg-input text-sm text-foreground focus:outline-none focus:border-primary resize-y"
        />
      </div>

      <div className="p-4 rounded-md bg-muted border border-border text-xs text-muted-foreground leading-relaxed">
        Compliance Notice: Utedeco Global (UTEDECO GLOBAL LIMITED) does not advertise speculative or guaranteed investment returns. All investment discussions are supported by independent title verification, physical inspection access, and professional risk assessment.
      </div>

      <label className="flex items-start gap-2.5 text-xs text-muted-foreground cursor-pointer">
        <input
          type="checkbox"
          checked={fields.privacyConsent}
          onChange={(e) => setFields({ ...fields, privacyConsent: e.target.checked })}
          className="mt-0.5 h-4 w-4 rounded border-border accent-primary"
        />
        <span>
          I consent to Utedeco Global processing my investor relations enquiry under the{' '}
          <Link href="/privacy" className="text-primary underline hover:text-primary/80">
            Privacy Policy
          </Link>
          .
        </span>
      </label>

      {feedback && (
        <div
          role="alert"
          className={`flex items-start gap-2.5 p-4 rounded-md border text-sm ${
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
        className="min-h-[46px] inline-flex items-center justify-center gap-2 px-7 py-3 rounded-md bg-primary text-primary-foreground text-sm font-semibold hover:bg-primary/90 disabled:opacity-60 transition-colors"
      >
        <Send className="w-4 h-4" aria-hidden="true" />
        {status === 'submitting' ? 'Submitting Request...' : 'Submit Investor Enquiry'}
      </button>
    </form>
  )
}
