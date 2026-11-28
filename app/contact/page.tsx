import Link from 'next/link'
import { ExternalLink, Mail, MapPin, MessageCircle, Phone } from 'lucide-react'
import { SITE_CONFIG } from '@/lib/site-config'
import { buildMetadata, getBreadcrumbSchema, getWebPageSchema } from '@/lib/seo'
import { SiteHeader } from '@/components/SiteHeader'
import { SiteFooter } from '@/components/SiteFooter'
import { ContactForm } from '@/components/ContactForm'
import { JsonLd } from '@/components/JsonLd'

export const metadata = buildMetadata({
  title: 'Contact UTEDECO Properties | Abuja Real Estate Office',
  description:
    'Contact UTEDECO Properties at FHA Estate, Lugbe, Abuja. Call 07031045001, chat via WhatsApp, email utedecoproperties@gmail.com, or submit a structured corporate enquiry.',
  path: '/contact',
})

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ service?: string }>
}) {
  const resolvedParams = await searchParams
  const validValues = new Set<string>(SITE_CONFIG.enquiryCategories.map((c) => c.value))
  const defaultCategory =
    resolvedParams?.service && validValues.has(resolvedParams.service)
      ? resolvedParams.service
      : 'general'

  return (
    <>
      <JsonLd
        data={getWebPageSchema({
          title: 'Contact UTEDECO Properties',
          description: 'Verified Abuja office address, phone, WhatsApp, and enquiry form.',
          path: '/contact',
        })}
      />
      <JsonLd
        data={getBreadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Contact', path: '/contact' },
        ])}
      />
      <SiteHeader />

      <main className="overflow-x-clip">
        <section className="bg-card border-b border-border py-14 md:py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl space-y-4">
            <p className="text-xs font-medium text-primary">Contact Us</p>
            <h1 className="font-display text-4xl md:text-5xl font-bold text-foreground tracking-tight">
              Speak With UTEDECO Properties
            </h1>
            <p className="text-base md:text-lg text-muted-foreground leading-relaxed">
              Reach our Abuja head office regarding property acquisitions, development projects, construction scopes, property management, or partnerships.
            </p>
          </div>
        </section>

        <section className="py-14 md:py-20 bg-background">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5 space-y-6">
              <div className="bg-card border border-border rounded-lg p-6 md:p-7 space-y-5">
                <h2 className="font-display text-xl font-semibold text-foreground">
                  Verified Office Channels
                </h2>

                <div className="space-y-4 text-sm">
                  <div className="flex items-start gap-3">
                    <MapPin className="w-5 h-5 text-primary shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <p className="font-medium text-foreground">Head Office Address</p>
                      <p className="text-muted-foreground mt-0.5 leading-relaxed">
                        {SITE_CONFIG.contact.address}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Phone className="w-5 h-5 text-primary shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <p className="font-medium text-foreground">Telephone</p>
                      <a
                        href={`tel:${SITE_CONFIG.contact.phoneE164}`}
                        className="text-primary hover:underline mt-0.5 inline-block"
                      >
                        {SITE_CONFIG.contact.phoneDisplay}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <MessageCircle className="w-5 h-5 text-primary shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <p className="font-medium text-foreground">WhatsApp Direct</p>
                      <a
                        href={SITE_CONFIG.contact.whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-primary hover:underline mt-0.5 inline-flex items-center gap-1"
                      >
                        Message on WhatsApp ({SITE_CONFIG.contact.phoneDisplay})
                        <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Mail className="w-5 h-5 text-primary shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <p className="font-medium text-foreground">Official Email</p>
                      <a
                        href={`mailto:${SITE_CONFIG.contact.email}`}
                        className="text-primary hover:underline mt-0.5 inline-block break-all"
                      >
                        {SITE_CONFIG.contact.email}
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-card border border-border rounded-lg p-6 space-y-3">
                <h2 className="font-display text-lg font-semibold text-foreground">
                  Lugbe, Abuja Location Directions
                </h2>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Neighbourhood B, FHA Estate, Along 42 Road, Lugbe, Abuja, Federal Capital Territory, Nigeria.
                </p>
                <div className="flex flex-wrap gap-3 pt-1">
                  <a
                    href={SITE_CONFIG.contact.mapSearchUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-h-[42px] inline-flex items-center gap-2 px-4 py-2 rounded-md border border-border bg-background text-sm font-medium text-foreground hover:border-primary transition-colors"
                  >
                    Open in Google Maps
                    <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                  <Link
                    href="/list-your-property"
                    className="min-h-[42px] inline-flex items-center px-4 py-2 rounded-md text-sm font-medium text-primary hover:underline"
                  >
                    Want to list a property?
                  </Link>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 space-y-4">
              <h2 className="font-display text-2xl font-bold text-foreground">
                Send an Enquiry
              </h2>
              <ContactForm defaultCategory={defaultCategory} />
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </>
  )
}
