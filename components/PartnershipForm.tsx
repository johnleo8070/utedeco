'use client'

import { useState } from 'react'
import Link from 'next/link'
import { AlertCircle, CheckCircle2, FileText, Send, Trash2 } from 'lucide-react'

const PARTNERSHIP_CATEGORIES = [
  'Private & Institutional Investors',
  'Real Estate Investment Groups & Cooperatives',
  'Landowners & Property Developers (Joint Venture)',
  'Financial Institutions',
  'Construction & Infrastructure Companies',
  'International Development Partners',
  'Government & Private-Sector Institutions',
  'Real Estate Agents & Brokers',
  'Affiliate Referral Partner',
]

export function PartnershipForm() {
  const [formStartedAt] = useState(() => Date.now())
  const [websiteUrl, setWebsiteUrl] = useState('')
  const [fields, setFields] = useState({
    applicantName: '',
    organizationName: '',
    email: '',
    phone: '',
    category: PARTNERSHIP_CATEGORIES[0],
    location: '',
    experience: '',
    proposalDescription: '',
    agreementConfirmed: false,
    privacyConsent: false,
  })
  const [documents, setDocuments] = useState<File[]>([])
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle')
  const [feedback, setFeedback] = useState('')

  const handleFiles = (event: React.ChangeEvent<HTMLInputElement>) => {
    const selected = Array.from(event.target.files || [])
    if (selected.length === 0) return
    setDocuments((prev) => [...prev, ...selected].slice(0, 3))
    event.target.value = ''
  }

  const removeDocument = (idx: number) => {
    setDocuments((prev) => prev.filter((_, i) => i !== idx))
  }

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault()
    setStatus('submitting')
    setFeedback('')

    const payload = new FormData()
    Object.entries(fields).forEach(([key, value]) => {
      payload.append(key, typeof value === 'boolean' ? String(value) : value)
    })
    payload.append('website_url', websiteUrl)
    payload.append('formStartedAt', String(formStartedAt))
    documents.forEach((doc) => payload.append('documents', doc))

    try {
      const res = await fetch('/api/partnerships', {
        method: 'POST',
        body: payload,
      })
      const data = await res.json()

      if (!res.ok) {
        setStatus('error')
        setFeedback(data.error || 'Unable to submit partnership application.')
        return
      }

      setStatus('success')
      setFeedback(data.message || 'Your partnership application has been submitted.')
      setDocuments([])
      setFields((prev) => ({
        ...prev,
        applicantName: '',
        organizationName: '',
        email: '',
        phone: '',
        location: '',
        experience: '',
        proposalDescription: '',
        agreementConfirmed: false,
        privacyConsent: false,
      }))
    } catch {
      setStatus('error')
      setFeedback('Network error submitting partnership application. Please try again.')
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-card border border-border rounded-lg p-6 md:p-8 space-y-5"
      noValidate
    >
      <div className="hidden" aria-hidden="true">
        <label htmlFor="partner-website-url">Website</label>
        <input
          id="partner-website-url"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={websiteUrl}
          onChange={(e) => setWebsiteUrl(e.target.value)}
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label htmlFor="partner-name" className="block text-sm font-medium mb-1.5">
            Applicant Full Name <span className="text-destructive">*</span>
          </label>
          <input
            id="partner-name"
            type="text"
            required
            value={fields.applicantName}
            onChange={(e) => setFields({ ...fields, applicantName: e.target.value })}
            placeholder="Your full name"
            className="w-full h-11 px-3.5 rounded-md border border-border bg-input text-sm focus:outline-none focus:border-primary"
          />
        </div>
        <div>
          <label htmlFor="partner-org" className="block text-sm font-medium mb-1.5">
            Company / Practice Name (Optional)
          </label>
          <input
            id="partner-org"
            type="text"
            value={fields.organizationName}
            onChange={(e) => setFields({ ...fields, organizationName: e.target.value })}
            placeholder="Organization or brokerage"
            className="w-full h-11 px-3.5 rounded-md border border-border bg-input text-sm focus:outline-none focus:border-primary"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label htmlFor="partner-email" className="block text-sm font-medium mb-1.5">
            Email Address <span className="text-destructive">*</span>
          </label>
          <input
            id="partner-email"
            type="email"
            required
            value={fields.email}
            onChange={(e) => setFields({ ...fields, email: e.target.value })}
            placeholder="name@company.com"
            className="w-full h-11 px-3.5 rounded-md border border-border bg-input text-sm focus:outline-none focus:border-primary"
          />
        </div>
        <div>
          <label htmlFor="partner-phone" className="block text-sm font-medium mb-1.5">
            Phone Number <span className="text-destructive">*</span>
          </label>
          <input
            id="partner-phone"
            type="tel"
            required
            value={fields.phone}
            onChange={(e) => setFields({ ...fields, phone: e.target.value })}
            placeholder="0703 000 0000"
            className="w-full h-11 px-3.5 rounded-md border border-border bg-input text-sm focus:outline-none focus:border-primary"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label htmlFor="partner-category" className="block text-sm font-medium mb-1.5">
            Partnership Category <span className="text-destructive">*</span>
          </label>
          <select
            id="partner-category"
            value={fields.category}
            onChange={(e) => setFields({ ...fields, category: e.target.value })}
            className="w-full h-11 px-3.5 rounded-md border border-border bg-input text-sm focus:outline-none focus:border-primary"
          >
            {PARTNERSHIP_CATEGORIES.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="partner-location" className="block text-sm font-medium mb-1.5">
            Primary Operating City / State <span className="text-destructive">*</span>
          </label>
          <input
            id="partner-location"
            type="text"
            required
            value={fields.location}
            onChange={(e) => setFields({ ...fields, location: e.target.value })}
            placeholder="e.g. Abuja, FCT"
            className="w-full h-11 px-3.5 rounded-md border border-border bg-input text-sm focus:outline-none focus:border-primary"
          />
        </div>
      </div>

      <div>
        <label htmlFor="partner-experience" className="block text-sm font-medium mb-1.5">
          Relevant Experience / Specialization (Optional)
        </label>
        <input
          id="partner-experience"
          type="text"
          value={fields.experience}
          onChange={(e) => setFields({ ...fields, experience: e.target.value })}
          placeholder="e.g. Residential brokerage, civil contracting, joint venture land"
          className="w-full h-11 px-3.5 rounded-md border border-border bg-input text-sm focus:outline-none focus:border-primary"
        />
      </div>

      <div>
        <label htmlFor="partner-proposal" className="block text-sm font-medium mb-1.5">
          Collaboration Proposal &amp; Overview <span className="text-destructive">*</span>
        </label>
        <textarea
          id="partner-proposal"
          rows={4}
          required
          value={fields.proposalDescription}
          onChange={(e) => setFields({ ...fields, proposalDescription: e.target.value })}
          placeholder="Outline how you wish to partner with Utedeco Global, project locations, or capabilities..."
          className="w-full p-3.5 rounded-md border border-border bg-input text-sm focus:outline-none focus:border-primary resize-y"
        />
      </div>

      <div>
        <label htmlFor="partner-docs" className="block text-sm font-medium mb-1.5">
          Supporting Profile or Proposal Documents (Optional, up to 3 PDF/JPG/PNG files, max 5MB each)
        </label>
        <div className="border border-dashed border-border rounded-md p-4 bg-muted/40">
          <label htmlFor="partner-docs" className="flex items-center gap-2.5 text-sm text-primary font-medium cursor-pointer">
            <FileText className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Attach company profile or brief ({documents.length}/3)</span>
            <input
              id="partner-docs"
              type="file"
              accept=".pdf,image/jpeg,image/png,image/webp"
              multiple
              disabled={documents.length >= 3}
              onChange={handleFiles}
              className="sr-only"
            />
          </label>
          {documents.length > 0 && (
            <ul className="mt-3 space-y-1.5 text-xs text-foreground">
              {documents.map((file, idx) => (
                <li key={`${file.name}-${idx}`} className="flex items-center justify-between gap-2 bg-card px-2.5 py-1.5 rounded border border-border">
                  <span className="truncate">{file.name}</span>
                  <button
                    type="button"
                    onClick={() => removeDocument(idx)}
                    aria-label={`Remove ${file.name}`}
                    className="text-muted-foreground hover:text-destructive"
                  >
                    <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      <div className="p-4 rounded-md bg-muted border border-border text-xs text-muted-foreground leading-relaxed">
        Notice: Submitting a partnership application initiates a commercial and due diligence review. It does not automatically constitute a partnership, agency mandate, or binding contract with Utedeco Global (UTEDECO GLOBAL LIMITED).
      </div>

      <div className="space-y-2.5">
        <label className="flex items-start gap-2.5 text-xs text-muted-foreground cursor-pointer">
          <input
            type="checkbox"
            checked={fields.agreementConfirmed}
            onChange={(e) => setFields({ ...fields, agreementConfirmed: e.target.checked })}
            className="mt-0.5 h-4 w-4 rounded border-border accent-primary"
          />
          <span>
            I acknowledge that submitting this application is subject to Utedeco Global review and formal written agreement.
          </span>
        </label>
        <label className="flex items-start gap-2.5 text-xs text-muted-foreground cursor-pointer">
          <input
            type="checkbox"
            checked={fields.privacyConsent}
            onChange={(e) => setFields({ ...fields, privacyConsent: e.target.checked })}
            className="mt-0.5 h-4 w-4 rounded border-border accent-primary"
          />
          <span>
            I agree to the processing of my application under the{' '}
            <Link href="/privacy" className="text-primary underline hover:text-primary/80">
              Privacy Policy
            </Link>
            .
          </span>
        </label>
      </div>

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
        {status === 'submitting' ? 'Submitting Application...' : 'Apply for Partnership'}
      </button>
    </form>
  )
}
