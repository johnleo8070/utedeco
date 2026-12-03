'use client'

import { useState } from 'react'
import Link from 'next/link'
import { AlertCircle, CheckCircle2, ImagePlus, Trash2, Upload } from 'lucide-react'

interface PreviewFile {
  file: File
  previewUrl: string
}

export function PropertySubmissionForm() {
  const [formStartedAt] = useState(() => Date.now())
  const [websiteUrl, setWebsiteUrl] = useState('')
  const [fields, setFields] = useState({
    fullName: '',
    email: '',
    phone: '',
    whatsapp: '',
    preferredContact: 'Phone Call',
    propertyType: 'Residential',
    propertyLocation: '',
    state: 'FCT Abuja',
    city: '',
    address: '',
    bedrooms: '',
    condition: 'Completed / Ready to Occupy',
    description: '',
    askingPrice: '',
    expectedMarketValue: '',
    additionalInfo: '',
    representation: 'Marketing & Sales Representation',
    accuracyConfirmed: false,
    privacyConsent: false,
  })
  const [images, setImages] = useState<PreviewFile[]>([])
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle')
  const [feedback, setFeedback] = useState('')

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const selected = Array.from(event.target.files || [])
    if (selected.length === 0) return

    const remainingSlots = 6 - images.length
    const nextBatch = selected.slice(0, Math.max(0, remainingSlots)).map((file) => ({
      file,
      previewUrl: URL.createObjectURL(file),
    }))
    setImages((prev) => [...prev, ...nextBatch])
    event.target.value = ''
  }

  const removeImage = (index: number) => {
    setImages((prev) => {
      const target = prev[index]
      if (target) URL.revokeObjectURL(target.previewUrl)
      return prev.filter((_, idx) => idx !== index)
    })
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
    images.forEach((entry) => {
      payload.append('images', entry.file)
    })

    try {
      const res = await fetch('/api/property-submissions', {
        method: 'POST',
        body: payload,
      })
      const data = await res.json()

      if (!res.ok) {
        setStatus('error')
        setFeedback(data.error || 'Please review required fields and try again.')
        return
      }

      setStatus('success')
      setFeedback(data.message || 'Property submitted for review.')
      images.forEach((entry) => URL.revokeObjectURL(entry.previewUrl))
      setImages([])
      setFields((prev) => ({
        ...prev,
        propertyLocation: '',
        city: '',
        address: '',
        bedrooms: '',
        description: '',
        askingPrice: '',
        expectedMarketValue: '',
        additionalInfo: '',
        accuracyConfirmed: false,
        privacyConsent: false,
      }))
    } catch {
      setStatus('error')
      setFeedback('Network error submitting property details. Please try again.')
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-card border border-border rounded-lg p-6 md:p-8 space-y-8"
      noValidate
    >
      <div className="hidden" aria-hidden="true">
        <label htmlFor="prop-website-url">Website</label>
        <input
          id="prop-website-url"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={websiteUrl}
          onChange={(e) => setWebsiteUrl(e.target.value)}
        />
      </div>

      <section className="space-y-4">
        <h3 className="font-display text-lg font-semibold text-foreground border-b border-border pb-2">
          1. Owner / Representative Contact Information
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label htmlFor="prop-fullName" className="block text-sm font-medium mb-1.5">
              Full Name <span className="text-destructive">*</span>
            </label>
            <input
              id="prop-fullName"
              type="text"
              required
              value={fields.fullName}
              onChange={(e) => setFields({ ...fields, fullName: e.target.value })}
              placeholder="Your full name"
              className="w-full h-11 px-3.5 rounded-md border border-border bg-input text-sm focus:outline-none focus:border-primary"
            />
          </div>
          <div>
            <label htmlFor="prop-email" className="block text-sm font-medium mb-1.5">
              Email Address <span className="text-destructive">*</span>
            </label>
            <input
              id="prop-email"
              type="email"
              required
              value={fields.email}
              onChange={(e) => setFields({ ...fields, email: e.target.value })}
              placeholder="owner@example.com"
              className="w-full h-11 px-3.5 rounded-md border border-border bg-input text-sm focus:outline-none focus:border-primary"
            />
          </div>
          <div>
            <label htmlFor="prop-phone" className="block text-sm font-medium mb-1.5">
              Phone Number <span className="text-destructive">*</span>
            </label>
            <input
              id="prop-phone"
              type="tel"
              required
              value={fields.phone}
              onChange={(e) => setFields({ ...fields, phone: e.target.value })}
              placeholder="0703 000 0000"
              className="w-full h-11 px-3.5 rounded-md border border-border bg-input text-sm focus:outline-none focus:border-primary"
            />
          </div>
          <div>
            <label htmlFor="prop-whatsapp" className="block text-sm font-medium mb-1.5">
              WhatsApp Number (Optional)
            </label>
            <input
              id="prop-whatsapp"
              type="tel"
              value={fields.whatsapp}
              onChange={(e) => setFields({ ...fields, whatsapp: e.target.value })}
              placeholder="If different from phone"
              className="w-full h-11 px-3.5 rounded-md border border-border bg-input text-sm focus:outline-none focus:border-primary"
            />
          </div>
        </div>
        <div className="max-w-xs">
          <label htmlFor="prop-preferred" className="block text-sm font-medium mb-1.5">
            Preferred Contact Method
          </label>
          <select
            id="prop-preferred"
            value={fields.preferredContact}
            onChange={(e) => setFields({ ...fields, preferredContact: e.target.value })}
            className="w-full h-11 px-3.5 rounded-md border border-border bg-input text-sm focus:outline-none focus:border-primary"
          >
            <option value="Phone Call">Phone Call</option>
            <option value="WhatsApp">WhatsApp</option>
            <option value="Email">Email</option>
          </select>
        </div>
      </section>

      <section className="space-y-4">
        <h3 className="font-display text-lg font-semibold text-foreground border-b border-border pb-2">
          2. Property Details &amp; Pricing
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label htmlFor="prop-type" className="block text-sm font-medium mb-1.5">
              Property Type <span className="text-destructive">*</span>
            </label>
            <select
              id="prop-type"
              value={fields.propertyType}
              onChange={(e) => setFields({ ...fields, propertyType: e.target.value })}
              className="w-full h-11 px-3.5 rounded-md border border-border bg-input text-sm focus:outline-none focus:border-primary"
            >
              <option value="Residential">Residential Home / Duplex / Apartment</option>
              <option value="Land">Land / Plot</option>
              <option value="Commercial">Commercial Building / Office</option>
              <option value="Mixed-Use">Mixed-Use Property</option>
              <option value="Industrial">Industrial / Warehouse</option>
            </select>
          </div>
          <div>
            <label htmlFor="prop-condition" className="block text-sm font-medium mb-1.5">
              Current Condition
            </label>
            <select
              id="prop-condition"
              value={fields.condition}
              onChange={(e) => setFields({ ...fields, condition: e.target.value })}
              className="w-full h-11 px-3.5 rounded-md border border-border bg-input text-sm focus:outline-none focus:border-primary"
            >
              <option value="Completed / Ready to Occupy">Completed / Ready to Occupy</option>
              <option value="Newly Built / Carcass">Newly Built / Carcass</option>
              <option value="Under Construction">Under Construction</option>
              <option value="Vacant Land">Vacant Land</option>
              <option value="Requires Renovation">Requires Renovation</option>
            </select>
          </div>
          <div>
            <label htmlFor="prop-location" className="block text-sm font-medium mb-1.5">
              District / Area <span className="text-destructive">*</span>
            </label>
            <input
              id="prop-location"
              type="text"
              required
              value={fields.propertyLocation}
              onChange={(e) => setFields({ ...fields, propertyLocation: e.target.value })}
              placeholder="e.g. Lugbe, Guzape, Wuse II"
              className="w-full h-11 px-3.5 rounded-md border border-border bg-input text-sm focus:outline-none focus:border-primary"
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label htmlFor="prop-city" className="block text-sm font-medium mb-1.5">
                City <span className="text-destructive">*</span>
              </label>
              <input
                id="prop-city"
                type="text"
                required
                value={fields.city}
                onChange={(e) => setFields({ ...fields, city: e.target.value })}
                placeholder="Abuja"
                className="w-full h-11 px-3.5 rounded-md border border-border bg-input text-sm focus:outline-none focus:border-primary"
              />
            </div>
            <div>
              <label htmlFor="prop-state" className="block text-sm font-medium mb-1.5">
                State <span className="text-destructive">*</span>
              </label>
              <input
                id="prop-state"
                type="text"
                required
                value={fields.state}
                onChange={(e) => setFields({ ...fields, state: e.target.value })}
                placeholder="FCT Abuja"
                className="w-full h-11 px-3.5 rounded-md border border-border bg-input text-sm focus:outline-none focus:border-primary"
              />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label htmlFor="prop-address" className="block text-sm font-medium mb-1.5">
              Street Address / Landmark (Optional)
            </label>
            <input
              id="prop-address"
              type="text"
              value={fields.address}
              onChange={(e) => setFields({ ...fields, address: e.target.value })}
              placeholder="Estate or street landmark"
              className="w-full h-11 px-3.5 rounded-md border border-border bg-input text-sm focus:outline-none focus:border-primary"
            />
          </div>
          <div>
            <label htmlFor="prop-bedrooms" className="block text-sm font-medium mb-1.5">
              Bedrooms / Plot Size (sqm)
            </label>
            <input
              id="prop-bedrooms"
              type="text"
              value={fields.bedrooms}
              onChange={(e) => setFields({ ...fields, bedrooms: e.target.value })}
              placeholder="e.g. 4 Bedrooms or 600 sqm"
              className="w-full h-11 px-3.5 rounded-md border border-border bg-input text-sm focus:outline-none focus:border-primary"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label htmlFor="prop-askingPrice" className="block text-sm font-medium mb-1.5">
              Asking Price (NGN) <span className="text-destructive">*</span>
            </label>
            <input
              id="prop-askingPrice"
              type="text"
              required
              value={fields.askingPrice}
              onChange={(e) => setFields({ ...fields, askingPrice: e.target.value })}
              placeholder="e.g. ₦85,000,000"
              className="w-full h-11 px-3.5 rounded-md border border-border bg-input text-sm focus:outline-none focus:border-primary"
            />
          </div>
          <div>
            <label htmlFor="prop-expectedValue" className="block text-sm font-medium mb-1.5">
              Estimated Market Value (Optional)
            </label>
            <input
              id="prop-expectedValue"
              type="text"
              value={fields.expectedMarketValue}
              onChange={(e) => setFields({ ...fields, expectedMarketValue: e.target.value })}
              placeholder="Optional valuation reference"
              className="w-full h-11 px-3.5 rounded-md border border-border bg-input text-sm focus:outline-none focus:border-primary"
            />
          </div>
        </div>

        <div>
          <label htmlFor="prop-description" className="block text-sm font-medium mb-1.5">
            Property Description &amp; Title Status <span className="text-destructive">*</span>
          </label>
          <textarea
            id="prop-description"
            rows={4}
            required
            value={fields.description}
            onChange={(e) => setFields({ ...fields, description: e.target.value })}
            placeholder="Describe rooms, finishing, title documentation available, access roads, and utilities..."
            className="w-full p-3.5 rounded-md border border-border bg-input text-sm focus:outline-none focus:border-primary resize-y"
          />
        </div>

        <div>
          <label htmlFor="prop-additionalInfo" className="block text-sm font-medium mb-1.5">
            Additional Notes (Optional)
          </label>
          <textarea
            id="prop-additionalInfo"
            rows={2}
            value={fields.additionalInfo}
            onChange={(e) => setFields({ ...fields, additionalInfo: e.target.value })}
            placeholder="Preferred inspection schedule or joint venture terms..."
            className="w-full p-3.5 rounded-md border border-border bg-input text-sm focus:outline-none focus:border-primary resize-y"
          />
        </div>
      </section>

      <section className="space-y-4">
        <h3 className="font-display text-lg font-semibold text-foreground border-b border-border pb-2">
          3. Property Photos (Up to 6 Images, Max 5MB Each)
        </h3>
        <div className="border border-dashed border-border rounded-lg p-6 bg-muted/40">
          <label
            htmlFor="prop-images"
            className="flex flex-col items-center justify-center gap-2 cursor-pointer text-center"
          >
            <ImagePlus className="w-7 h-7 text-primary" aria-hidden="true" />
            <span className="text-sm font-medium text-foreground">
              Select JPG, PNG, or WebP property photographs
            </span>
            <span className="text-xs text-muted-foreground">
              {images.length} of 6 selected
            </span>
            <input
              id="prop-images"
              type="file"
              accept="image/jpeg,image/png,image/webp"
              multiple
              disabled={images.length >= 6}
              onChange={handleFileChange}
              className="sr-only"
            />
          </label>

          {images.length > 0 && (
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mt-5">
              {images.map((item, idx) => (
                <div
                  key={`${item.file.name}-${idx}`}
                  className="relative border border-border rounded-md overflow-hidden bg-card"
                >
                  <img
                    src={item.previewUrl}
                    alt={`Selected property photo ${idx + 1}`}
                    className="w-full h-28 object-cover"
                  />
                  <button
                    type="button"
                    onClick={() => removeImage(idx)}
                    aria-label={`Remove ${item.file.name}`}
                    className="absolute top-1.5 right-1.5 w-7 h-7 rounded bg-charcoal/80 text-white flex items-center justify-center hover:bg-destructive transition-colors"
                  >
                    <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="space-y-4">
        <h3 className="font-display text-lg font-semibold text-foreground border-b border-border pb-2">
          4. Representation &amp; Verification Consent
        </h3>
        <fieldset className="space-y-2.5">
          <legend className="text-sm font-medium text-foreground mb-1">
            Select how you would like Utedeco Global to engage <span className="text-destructive">*</span>
          </legend>
          {[
            'Marketing & Sales Representation',
            'Lease / Property Management',
            'Joint Venture Development Discussion',
            'Direct Purchase Evaluation',
          ].map((option) => (
            <label key={option} className="flex items-center gap-2.5 text-sm text-foreground cursor-pointer">
              <input
                type="radio"
                name="representation"
                value={option}
                checked={fields.representation === option}
                onChange={(e) => setFields({ ...fields, representation: e.target.value })}
                className="h-4 w-4 accent-primary"
              />
              <span>{option}</span>
            </label>
          ))}
        </fieldset>

        <div className="space-y-3 pt-2">
          <label className="flex items-start gap-2.5 text-xs text-muted-foreground cursor-pointer">
            <input
              type="checkbox"
              checked={fields.accuracyConfirmed}
              onChange={(e) => setFields({ ...fields, accuracyConfirmed: e.target.checked })}
              className="mt-0.5 h-4 w-4 rounded border-border accent-primary"
            />
            <span>
              I confirm that I am the property owner or authorized representative, the submitted details are accurate, and I understand Utedeco Global (UTEDECO GLOBAL LIMITED) conducts manual verification prior to publishing any listing.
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
              I consent to Utedeco Global (UTEDECO GLOBAL LIMITED) processing this submission under our{' '}
              <Link href="/privacy" className="text-primary underline hover:text-primary/80">
                Privacy Policy
              </Link>
              .
            </span>
          </label>
        </div>
      </section>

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
        <Upload className="w-4 h-4" aria-hidden="true" />
        {status === 'submitting' ? 'Submitting Property...' : 'Submit Property for Verification'}
      </button>
    </form>
  )
}
