'use client'

import { useState } from 'react'
import Link from 'next/link'
import { AlertCircle, CheckCircle2, Send } from 'lucide-react'

const INTEREST_OPTIONS = [
  'Real Estate Sales',
  'Property Development',
  'Land Acquisition',
  'Construction Projects',
  'Investment Advisory',
  'Property Management',
]

export function AffiliateForm() {
  const [formStartedAt] = useState(() => Date.now())
  const [websiteUrl, setWebsiteUrl] = useState('')
  const [formData, setFormData] = useState({
    fullName: '',
    dateOfBirth: '',
    gender: '',
    phone: '',
    whatsapp: '',
    email: '',
    address: '',
    city: '',
    state: '',
    country: 'Nigeria',
    occupation: '',
    company: '',
    experience: '0-2',
    interests: [] as string[],
    bankName: '',
    accountName: '',
    accountNumber: '',
    heardAbout: 'website',
    socialMedia: '',
    website: '',
  })
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle')
  const [feedback, setFeedback] = useState('')

  const toggleInterest = (item: string) => {
    setFormData((prev) => ({
      ...prev,
      interests: prev.interests.includes(item)
        ? prev.interests.filter((entry) => entry !== item)
        : [...prev.interests, item],
    }))
  }

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault()
    setStatus('submitting')
    setFeedback('')

    try {
      const res = await fetch('/api/send-affiliate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...formData,
          website_url: websiteUrl,
          formStartedAt,
        }),
      })
      const data = await res.json()
      if (!res.ok) {
        setStatus('error')
        setFeedback(data.error || 'Please complete all required fields and try again.')
        return
      }
      setStatus('success')
      setFeedback(data.message || 'Your affiliate application has been received.')
    } catch {
      setStatus('error')
      setFeedback('Network error submitting application. Please try again.')
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-card border border-border rounded-lg p-6 md:p-8 space-y-6"
      noValidate
    >
      <div className="hidden" aria-hidden="true">
        <label htmlFor="aff-website-url">Website</label>
        <input
          id="aff-website-url"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={websiteUrl}
          onChange={(e) => setWebsiteUrl(e.target.value)}
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label htmlFor="aff-fullName" className="block text-sm font-medium mb-1.5">
            Full Name <span className="text-destructive">*</span>
          </label>
          <input
            id="aff-fullName"
            type="text"
            required
            value={formData.fullName}
            onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
            className="w-full h-11 px-3.5 rounded-md border border-border bg-input text-sm focus:outline-none focus:border-primary"
          />
        </div>
        <div>
          <label htmlFor="aff-email" className="block text-sm font-medium mb-1.5">
            Email Address <span className="text-destructive">*</span>
          </label>
          <input
            id="aff-email"
            type="email"
            required
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            className="w-full h-11 px-3.5 rounded-md border border-border bg-input text-sm focus:outline-none focus:border-primary"
          />
        </div>
        <div>
          <label htmlFor="aff-phone" className="block text-sm font-medium mb-1.5">
            Phone Number <span className="text-destructive">*</span>
          </label>
          <input
            id="aff-phone"
            type="tel"
            required
            value={formData.phone}
            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
            className="w-full h-11 px-3.5 rounded-md border border-border bg-input text-sm focus:outline-none focus:border-primary"
          />
        </div>
        <div>
          <label htmlFor="aff-whatsapp" className="block text-sm font-medium mb-1.5">
            WhatsApp Number
          </label>
          <input
            id="aff-whatsapp"
            type="tel"
            value={formData.whatsapp}
            onChange={(e) => setFormData({ ...formData, whatsapp: e.target.value })}
            className="w-full h-11 px-3.5 rounded-md border border-border bg-input text-sm focus:outline-none focus:border-primary"
          />
        </div>
        <div>
          <label htmlFor="aff-city" className="block text-sm font-medium mb-1.5">
            City <span className="text-destructive">*</span>
          </label>
          <input
            id="aff-city"
            type="text"
            required
            value={formData.city}
            onChange={(e) => setFormData({ ...formData, city: e.target.value })}
            className="w-full h-11 px-3.5 rounded-md border border-border bg-input text-sm focus:outline-none focus:border-primary"
          />
        </div>
        <div>
          <label htmlFor="aff-state" className="block text-sm font-medium mb-1.5">
            State <span className="text-destructive">*</span>
          </label>
          <input
            id="aff-state"
            type="text"
            required
            value={formData.state}
            onChange={(e) => setFormData({ ...formData, state: e.target.value })}
            className="w-full h-11 px-3.5 rounded-md border border-border bg-input text-sm focus:outline-none focus:border-primary"
          />
        </div>
        <div>
          <label htmlFor="aff-country" className="block text-sm font-medium mb-1.5">
            Country <span className="text-destructive">*</span>
          </label>
          <input
            id="aff-country"
            type="text"
            required
            value={formData.country}
            onChange={(e) => setFormData({ ...formData, country: e.target.value })}
            className="w-full h-11 px-3.5 rounded-md border border-border bg-input text-sm focus:outline-none focus:border-primary"
          />
        </div>
        <div>
          <label htmlFor="aff-occupation" className="block text-sm font-medium mb-1.5">
            Occupation <span className="text-destructive">*</span>
          </label>
          <input
            id="aff-occupation"
            type="text"
            required
            value={formData.occupation}
            onChange={(e) => setFormData({ ...formData, occupation: e.target.value })}
            className="w-full h-11 px-3.5 rounded-md border border-border bg-input text-sm focus:outline-none focus:border-primary"
          />
        </div>
      </div>

      <div>
        <p className="text-sm font-medium mb-2">Areas of Interest</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2.5">
          {INTEREST_OPTIONS.map((item) => (
            <label key={item} className="flex items-center gap-2 text-sm text-foreground cursor-pointer">
              <input
                type="checkbox"
                checked={formData.interests.includes(item)}
                onChange={() => toggleInterest(item)}
                className="h-4 w-4 accent-primary"
              />
              <span>{item}</span>
            </label>
          ))}
        </div>
      </div>

      <p className="text-xs text-muted-foreground leading-relaxed">
        By submitting this application, you agree to our{' '}
        <Link href="/privacy" className="text-primary underline">
          Privacy Policy
        </Link>{' '}
        and understand that affiliate enrollment is subject to direct verification.
      </p>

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
        className="min-h-[46px] inline-flex items-center justify-center gap-2 px-6 py-3 rounded-md bg-primary text-primary-foreground text-sm font-semibold hover:bg-primary/90 disabled:opacity-60 transition-colors"
      >
        <Send className="w-4 h-4" aria-hidden="true" />
        {status === 'submitting' ? 'Submitting Application...' : 'Submit Affiliate Application'}
      </button>
    </form>
  )
}
