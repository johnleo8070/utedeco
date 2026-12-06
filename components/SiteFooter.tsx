'use client'

import { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { ArrowRight, Mail, MapPin, MessageCircle, Phone } from 'lucide-react'
import { SITE_CONFIG } from '@/lib/site-config'
import { SERVICES } from '@/lib/data/services'

export function SiteFooter() {
  const [email, setEmail] = useState('')
  const [websiteUrl, setWebsiteUrl] = useState('')
  const [formStartedAt] = useState(() => Date.now())
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle')
  const [feedback, setFeedback] = useState('')

  const handleSubscribe = async (event: React.FormEvent) => {
    event.preventDefault()
    setStatus('submitting')
    setFeedback('')

    try {
      const res = await fetch('/api/newsletter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email,
          website_url: websiteUrl,
          formStartedAt,
        }),
      })
      const data = await res.json()
      if (!res.ok) {
        setStatus('error')
        setFeedback(data.error || 'Unable to subscribe right now.')
        return
      }
      setStatus('success')
      setFeedback(data.message || 'Subscribed successfully.')
      setEmail('')
    } catch {
      setStatus('error')
      setFeedback('Network error. Please try again.')
    }
  }

  return (
    <footer className="bg-charcoal text-white border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 md:py-18">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/15">
          <div className="lg:col-span-4 space-y-5">
            <Link href="/" className="inline-block rounded-md overflow-hidden border border-white/10">
              <Image
                src={SITE_CONFIG.logo.src}
                alt={SITE_CONFIG.logo.alt}
                width={200}
                height={136}
                className="h-20 w-auto object-contain"
              />
            </Link>
            <p className="text-sm text-white/75 leading-relaxed max-w-sm">
              Utedeco Global (UTEDECO GLOBAL LIMITED) is a Nigerian real estate development, investment and business solutions company. Building Assets. Creating Opportunities. Transforming Communities.
            </p>
            <div className="space-y-2.5 text-sm text-white/80">
              <p className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-secondary shrink-0 mt-1" aria-hidden="true" />
                <span>{SITE_CONFIG.contact.address}</span>
              </p>
              <p className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-secondary shrink-0" aria-hidden="true" />
                <a
                  href={`tel:${SITE_CONFIG.contact.phoneE164}`}
                  className="hover:text-secondary transition-colors"
                >
                  {SITE_CONFIG.contact.phoneDisplay}
                </a>
              </p>
              <p className="flex items-center gap-2.5">
                <MessageCircle className="w-4 h-4 text-secondary shrink-0" aria-hidden="true" />
                <a
                  href={SITE_CONFIG.contact.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-secondary transition-colors"
                >
                  WhatsApp Chat
                </a>
              </p>
              <p className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-secondary shrink-0" aria-hidden="true" />
                <a
                  href={`mailto:${SITE_CONFIG.contact.email}`}
                  className="hover:text-secondary transition-colors break-all"
                >
                  {SITE_CONFIG.contact.email}
                </a>
              </p>
            </div>
          </div>

          <div className="lg:col-span-2 space-y-4">
            <h2 className="font-display text-sm font-semibold text-white tracking-wide">
              Company
            </h2>
            <ul className="space-y-2.5 text-sm text-white/75">
              <li>
                <Link href="/about" className="hover:text-secondary transition-colors">
                  About Us &amp; Governance
                </Link>
              </li>
              <li>
                <Link href="/investments" className="hover:text-secondary transition-colors">
                  Investor Relations
                </Link>
              </li>
              <li>
                <Link href="/properties" className="hover:text-secondary transition-colors">
                  Properties
                </Link>
              </li>
              <li>
                <Link href="/projects" className="hover:text-secondary transition-colors">
                  Projects Portfolio
                </Link>
              </li>
              <li>
                <Link href="/partnerships" className="hover:text-secondary transition-colors">
                  Strategic Partnerships
                </Link>
              </li>
              <li>
                <Link href="/networking" className="hover:text-secondary transition-colors">
                  Business Network
                </Link>
              </li>
              <li>
                <Link href="/list-your-property" className="hover:text-secondary transition-colors">
                  List Your Property
                </Link>
              </li>
              <li>
                <Link href="/blog" className="hover:text-secondary transition-colors">
                  Insights &amp; Guides
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-secondary transition-colors">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-3 space-y-4">
            <h2 className="font-display text-sm font-semibold text-white tracking-wide">
              Services
            </h2>
            <ul className="space-y-2.5 text-sm text-white/75">
              {SERVICES.map((service) => (
                <li key={service.slug}>
                  <Link
                    href={`/services/${service.slug}`}
                    className="hover:text-secondary transition-colors"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3 space-y-4">
            <h2 className="font-display text-sm font-semibold text-white tracking-wide">
              Market Briefings
            </h2>
            <p className="text-sm text-white/75 leading-relaxed">
              Receive verified property announcements and real estate advisory articles directly by email.
            </p>
            <form onSubmit={handleSubscribe} className="space-y-2.5" noValidate>
              <div className="hidden" aria-hidden="true">
                <label htmlFor="footer-website-url">Website</label>
                <input
                  id="footer-website-url"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={websiteUrl}
                  onChange={(e) => setWebsiteUrl(e.target.value)}
                />
              </div>
              <label htmlFor="footer-newsletter-email" className="sr-only">
                Email address
              </label>
              <input
                id="footer-newsletter-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email address"
                className="w-full h-11 px-3.5 rounded-md bg-white/10 border border-white/20 text-sm text-white placeholder:text-white/55 focus:outline-none focus:border-secondary"
              />
              <button
                type="submit"
                disabled={status === 'submitting'}
                className="w-full h-11 inline-flex items-center justify-center gap-2 px-4 rounded-md bg-secondary text-secondary-foreground text-sm font-semibold hover:bg-secondary/90 disabled:opacity-60 transition-colors"
              >
                {status === 'submitting' ? 'Subscribing...' : 'Subscribe'}
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
              {feedback && (
                <p
                  role="status"
                  className={`text-xs leading-relaxed ${
                    status === 'error' ? 'text-red-300' : 'text-emerald-300'
                  }`}
                >
                  {feedback}
                </p>
              )}
            </form>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-white/65">
          <p>
            &copy; {new Date().getFullYear()} {SITE_CONFIG.name} ({SITE_CONFIG.legalName}). All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <Link href="/affiliate" className="hover:text-white transition-colors">
              Affiliate Program
            </Link>
            <Link href="/privacy" className="hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-white transition-colors">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
