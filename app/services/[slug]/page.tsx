import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowLeft, ArrowRight, CheckCircle2, Info } from 'lucide-react'
import { SERVICES, getServiceBySlug } from '@/lib/data/services'
import { getPublishedArticles } from '@/lib/data/blog'
import { SITE_CONFIG } from '@/lib/site-config'
import { buildCanonicalUrl, buildMetadata, getBreadcrumbSchema } from '@/lib/seo'
import { SiteHeader } from '@/components/SiteHeader'
import { SiteFooter } from '@/components/SiteFooter'
import { ArchitecturalImage } from '@/components/ArchitecturalImage'
import { JsonLd } from '@/components/JsonLd'

export function generateStaticParams() {
  return SERVICES.map((service) => ({ slug: service.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const service = getServiceBySlug(slug)
  if (!service) {
    return buildMetadata({
      title: 'Service Not Found | UTEDECO Properties',
      description: 'Requested service page was not found.',
      path: `/services/${slug}`,
      noIndex: true,
    })
  }
  return buildMetadata({
    title: `${service.title} | UTEDECO Properties`,
    description: service.summary,
    path: `/services/${service.slug}`,
  })
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const service = getServiceBySlug(slug)
  if (!service) notFound()

  const relatedServices = SERVICES.filter((item) => service.relatedSlugs.includes(item.slug))
  const relatedArticles = getPublishedArticles().filter((article) =>
    article.relatedServiceSlugs.includes(service.slug)
  )

  const serviceSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: service.title,
    serviceType: service.title,
    description: service.description,
    url: buildCanonicalUrl(`/services/${service.slug}`),
    provider: {
      '@type': 'Organization',
      name: SITE_CONFIG.name,
      url: SITE_CONFIG.url,
    },
    areaServed: {
      '@type': 'Country',
      name: 'Nigeria',
    },
  }

  return (
    <>
      <JsonLd data={serviceSchema} />
      <JsonLd
        data={getBreadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Services', path: '/services' },
          { name: service.title, path: `/services/${service.slug}` },
        ])}
      />
      <SiteHeader />

      <main className="overflow-x-clip">
        <section className="bg-card border-b border-border py-12 md:py-18">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
            <Link
              href="/services"
              className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-primary transition-colors"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              All Services
            </Link>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              <div className="lg:col-span-6 space-y-5">
                <p className="text-xs font-mono text-primary tabular-nums">
                  Service {service.number}
                </p>
                <h1 className="font-display text-4xl md:text-5xl font-bold text-foreground tracking-tight">
                  {service.title}
                </h1>
                <p className="text-base md:text-lg text-muted-foreground leading-relaxed">
                  {service.description}
                </p>

                {service.pendingConfirmation && service.confirmationNote && (
                  <div className="p-4 rounded-md bg-muted border border-border flex items-start gap-3 text-sm text-foreground">
                    <Info className="w-4 h-4 text-primary shrink-0 mt-0.5" aria-hidden="true" />
                    <p>{service.confirmationNote}</p>
                  </div>
                )}

                <div className="flex flex-wrap gap-3 pt-2">
                  <Link
                    href={`/contact?service=${service.enquiryCategory}`}
                    className="min-h-[46px] inline-flex items-center gap-2 px-6 py-3 rounded-md bg-primary text-primary-foreground text-sm font-semibold hover:bg-primary/90 transition-colors"
                  >
                    Discuss This Service
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                  <Link
                    href="/properties"
                    className="min-h-[46px] inline-flex items-center px-5 py-3 rounded-md border border-border bg-background text-sm font-medium text-foreground hover:border-primary transition-colors"
                  >
                    Explore Properties
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-6">
                <ArchitecturalImage
                  src={service.image}
                  alt={service.imageAlt}
                  priority
                  isIllustrative
                  illustrativeLabel="Illustrative architectural visual"
                  containerClassName="aspect-[16/10] rounded-lg"
                />
              </div>
            </div>
          </div>
        </section>

        <section className="py-16 md:py-22 bg-background border-b border-border">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-7 space-y-6">
              <h2 className="font-display text-2xl md:text-3xl font-bold text-foreground">
                Key Scope &amp; Deliverables
              </h2>
              <ul className="space-y-3.5">
                {service.deliverables.map((item) => (
                  <li
                    key={item}
                    className="bg-card border border-border rounded-lg p-4 flex items-start gap-3 text-sm md:text-base text-foreground"
                  >
                    <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-5 space-y-6">
              <h2 className="font-display text-2xl md:text-3xl font-bold text-foreground">
                Typical Engagement Process
              </h2>
              <div className="space-y-4">
                {service.process.map((phase, idx) => (
                  <div key={phase.step} className="bg-card border border-border rounded-lg p-5 space-y-1.5">
                    <p className="text-xs font-mono text-primary tabular-nums">Step 0{idx + 1}</p>
                    <h3 className="font-display text-base font-semibold text-foreground">{phase.step}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">{phase.detail}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="py-16 bg-card border-b border-border">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-6 space-y-4">
              <h2 className="font-display text-2xl font-bold text-foreground">Who This Service Supports</h2>
              <ul className="space-y-2.5 text-sm md:text-base text-muted-foreground">
                {service.idealFor.map((audience) => (
                  <li key={audience} className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-primary shrink-0 mt-1" aria-hidden="true" />
                    <span>{audience}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-6 space-y-4">
              <h2 className="font-display text-2xl font-bold text-foreground">Related Capabilities</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {relatedServices.map((rel) => (
                  <Link
                    key={rel.slug}
                    href={`/services/${rel.slug}`}
                    className="p-4 rounded-lg border border-border bg-background hover:border-primary transition-colors block space-y-1.5"
                  >
                    <p className="text-xs font-mono text-primary tabular-nums">{rel.number}</p>
                    <p className="font-display text-base font-semibold text-foreground">{rel.title}</p>
                    <p className="text-xs text-muted-foreground line-clamp-2">{rel.summary}</p>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </section>

        {relatedArticles.length > 0 && (
          <section className="py-16 bg-background">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
              <h2 className="font-display text-2xl font-bold text-foreground">Related Guides</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {relatedArticles.map((article) => (
                  <article key={article.slug} className="bg-card border border-border rounded-lg p-6 space-y-2">
                    <p className="text-xs text-muted-foreground">
                      {article.category} · {article.readTime}
                    </p>
                    <h3 className="font-display text-lg font-semibold text-foreground">
                      <Link href={`/blog/${article.slug}`} className="hover:text-primary">
                        {article.title}
                      </Link>
                    </h3>
                    <p className="text-sm text-muted-foreground">{article.excerpt}</p>
                  </article>
                ))}
              </div>
            </div>
          </section>
        )}
      </main>

      <SiteFooter />
    </>
  )
}
