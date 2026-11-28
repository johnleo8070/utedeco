import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { SERVICES } from '@/lib/data/services'
import { buildMetadata, getBreadcrumbSchema, getWebPageSchema } from '@/lib/seo'
import { SiteHeader } from '@/components/SiteHeader'
import { SiteFooter } from '@/components/SiteFooter'
import { ArchitecturalImage } from '@/components/ArchitecturalImage'
import { JsonLd } from '@/components/JsonLd'

export const metadata = buildMetadata({
  title: 'Real Estate, Construction & Property Services | UTEDECO Properties',
  description:
    'Explore all 8 UTEDECO Properties service disciplines: real estate sales, property development, construction, investment advisory, property management, business consultancy, interior design, and exterior design.',
  path: '/services',
})

export default function ServicesPage() {
  return (
    <>
      <JsonLd
        data={getWebPageSchema({
          title: 'Services | UTEDECO Properties',
          description: 'Comprehensive real estate, property development, construction, and consultancy services.',
          path: '/services',
        })}
      />
      <JsonLd
        data={getBreadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Services', path: '/services' },
        ])}
      />
      <SiteHeader />

      <main className="overflow-x-clip">
        <section className="bg-card border-b border-border py-14 md:py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl space-y-4">
            <p className="text-xs font-medium text-primary">Our Capabilities</p>
            <h1 className="font-display text-4xl md:text-5xl font-bold text-foreground tracking-tight">
              Comprehensive Real Estate, Construction &amp; Advisory Services
            </h1>
            <p className="text-base md:text-lg text-muted-foreground leading-relaxed">
              Every service line is structured around practical due diligence, clear deliverables, and coordinated execution across Nigeria.
            </p>
          </div>
        </section>

        <section className="py-16 md:py-22 bg-background">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-8">
            {SERVICES.map((service) => (
              <article
                key={service.slug}
                className="bg-card border border-border rounded-lg overflow-hidden flex flex-col"
              >
                <Link href={`/services/${service.slug}`}>
                  <ArchitecturalImage
                    src={service.image}
                    alt={service.imageAlt}
                    isIllustrative
                    illustrativeLabel="Illustrative architectural visual"
                    containerClassName="aspect-[16/9]"
                  />
                </Link>
                <div className="p-6 md:p-8 flex-1 flex flex-col justify-between space-y-5">
                  <div className="space-y-3">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
                      <span className="font-mono tabular-nums font-semibold text-primary">
                        {service.number}
                      </span>
                      {service.pendingConfirmation && (
                        <>
                          <span aria-hidden="true">&middot;</span>
                          <span>Service scope pending management confirmation</span>
                        </>
                      )}
                    </div>
                    <h2 className="font-display text-2xl font-semibold text-foreground">
                      <Link href={`/services/${service.slug}`} className="hover:text-primary transition-colors">
                        {service.title}
                      </Link>
                    </h2>
                    <p className="text-sm md:text-base text-muted-foreground leading-relaxed">
                      {service.description}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-border">
                    <Link
                      href={`/services/${service.slug}`}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline"
                    >
                      View Service Details
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </Link>
                    <Link
                      href={`/contact?service=${service.enquiryCategory}`}
                      className="text-sm font-medium text-foreground hover:text-primary transition-colors"
                    >
                      Request Consultation
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>
      </main>

      <SiteFooter />
    </>
  )
}
