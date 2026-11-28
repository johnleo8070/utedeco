import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowLeft, CheckCircle2, MessageCircle } from 'lucide-react'
import { getApprovedProperties, getPropertyBySlug } from '@/lib/data/properties'
import { SITE_CONFIG } from '@/lib/site-config'
import { buildCanonicalUrl, buildMetadata, getBreadcrumbSchema } from '@/lib/seo'
import { SiteHeader } from '@/components/SiteHeader'
import { SiteFooter } from '@/components/SiteFooter'
import { ArchitecturalImage } from '@/components/ArchitecturalImage'
import { ContactForm } from '@/components/ContactForm'
import { JsonLd } from '@/components/JsonLd'

export function generateStaticParams() {
  return getApprovedProperties().map((property) => ({ slug: property.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const property = getPropertyBySlug(slug)
  if (!property) {
    return buildMetadata({
      title: 'Property Not Found | UTEDECO Properties',
      description: 'Requested property listing is unavailable.',
      path: `/properties/${slug}`,
      noIndex: true,
    })
  }
  return buildMetadata({
    title: `${property.title} — ${property.location} | UTEDECO Properties`,
    description: property.summary,
    path: `/properties/${property.slug}`,
  })
}

export default async function PropertyDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const property = getPropertyBySlug(slug)
  if (!property) notFound()

  const offerSchema = {
    '@context': 'https://schema.org',
    '@type': 'RealEstateListing',
    name: property.title,
    description: property.description,
    url: buildCanonicalUrl(`/properties/${property.slug}`),
    ...(property.priceNumeric
      ? {
          offers: {
            '@type': 'Offer',
            price: property.priceNumeric,
            priceCurrency: 'NGN',
            availability:
              property.status === 'Available'
                ? 'https://schema.org/InStock'
                : 'https://schema.org/SoldOut',
          },
        }
      : {}),
  }

  return (
    <>
      <JsonLd data={offerSchema} />
      <JsonLd
        data={getBreadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Properties', path: '/properties' },
          { name: property.title, path: `/properties/${property.slug}` },
        ])}
      />
      <SiteHeader />

      <main className="overflow-x-clip bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16 space-y-10">
          <Link
            href="/properties"
            className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-primary"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            Back to Properties
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-7 space-y-8">
              <div className="space-y-3">
                <p className="text-xs text-muted-foreground">
                  {property.propertyType} · {property.transactionType} · {property.status}
                </p>
                <h1 className="font-display text-3xl md:text-4xl font-bold text-foreground">
                  {property.title}
                </h1>
                <p className="text-base text-muted-foreground">
                  {property.location}, {property.city}, {property.state}
                </p>
                <p className="font-display text-2xl font-bold text-primary tabular-nums">
                  {property.priceDisplay}
                </p>
              </div>

              <ArchitecturalImage
                src={property.images[0]?.src}
                alt={property.images[0]?.alt || property.title}
                isIllustrative={property.images[0]?.isIllustrative}
                showPlaceholder={property.images.length === 0}
                containerClassName="aspect-[16/10] rounded-lg"
                priority
              />

              <div className="bg-card border border-border rounded-lg p-6 space-y-4">
                <h2 className="font-display text-xl font-semibold text-foreground">
                  Property Specifications
                </h2>
                <dl className="grid grid-cols-2 sm:grid-cols-3 gap-4 text-sm">
                  <div>
                    <dt className="text-muted-foreground">Type</dt>
                    <dd className="font-medium text-foreground mt-0.5">{property.propertyType}</dd>
                  </div>
                  <div>
                    <dt className="text-muted-foreground">Transaction</dt>
                    <dd className="font-medium text-foreground mt-0.5">{property.transactionType}</dd>
                  </div>
                  {property.bedrooms !== undefined && (
                    <div>
                      <dt className="text-muted-foreground">Bedrooms</dt>
                      <dd className="font-medium text-foreground tabular-nums mt-0.5">{property.bedrooms}</dd>
                    </div>
                  )}
                  {property.areaSqm !== undefined && (
                    <div>
                      <dt className="text-muted-foreground">Area</dt>
                      <dd className="font-medium text-foreground tabular-nums mt-0.5">{property.areaSqm} sqm</dd>
                    </div>
                  )}
                  {property.titleDocument && (
                    <div>
                      <dt className="text-muted-foreground">Title Document</dt>
                      <dd className="font-medium text-foreground mt-0.5">{property.titleDocument}</dd>
                    </div>
                  )}
                </dl>
              </div>

              <div className="space-y-4">
                <h2 className="font-display text-xl font-semibold text-foreground">Overview</h2>
                <p className="text-sm md:text-base text-muted-foreground leading-relaxed whitespace-pre-line">
                  {property.description}
                </p>
              </div>

              {property.features.length > 0 && (
                <div className="space-y-3">
                  <h2 className="font-display text-xl font-semibold text-foreground">Key Features</h2>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-sm text-foreground">
                    {property.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-primary shrink-0 mt-0.5" aria-hidden="true" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            <div className="lg:col-span-5 space-y-6">
              <div className="bg-card border border-border rounded-lg p-6 space-y-4">
                <h2 className="font-display text-xl font-semibold text-foreground">
                  Enquire About This Property
                </h2>
                <a
                  href={`${SITE_CONFIG.contact.whatsappUrl}?text=${encodeURIComponent(
                    `Hello UTEDECO Properties, I am interested in ${property.title} (${property.location}).`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-md border border-border bg-background text-sm font-semibold text-foreground hover:border-primary transition-colors"
                >
                  <MessageCircle className="w-4 h-4 text-primary" aria-hidden="true" />
                  Chat on WhatsApp
                </a>
              </div>
              <ContactForm
                defaultCategory="property-purchase"
                propertyReference={`${property.title} (${property.id})`}
                compact
              />
            </div>
          </div>
        </div>
      </main>

      <SiteFooter />
    </>
  )
}
