import { getApprovedProperties } from '@/lib/data/properties'
import { buildMetadata, getBreadcrumbSchema, getWebPageSchema } from '@/lib/seo'
import { SiteHeader } from '@/components/SiteHeader'
import { SiteFooter } from '@/components/SiteFooter'
import { PropertyCatalog } from '@/components/PropertyCatalog'
import { JsonLd } from '@/components/JsonLd'

export const metadata = buildMetadata({
  title: 'Properties for Sale & Lease in Nigeria | Utedeco Global',
  description:
    'Browse verified residential, commercial, and land listings from Utedeco Global (UTEDECO GLOBAL LIMITED), or submit an acquisition brief directly.',
  path: '/properties',
})

export default function PropertiesPage() {
  const properties = getApprovedProperties()

  return (
    <>
      <JsonLd
        data={getWebPageSchema({
          title: 'Properties | Utedeco Global',
          description: 'Verified residential, commercial, and land properties from Utedeco Global (UTEDECO GLOBAL LIMITED).',
          path: '/properties',
        })}
      />
      <JsonLd
        data={getBreadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Properties', path: '/properties' },
        ])}
      />
      <SiteHeader />

      <main className="overflow-x-clip">
        <section className="bg-card border-b border-border py-14 md:py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl space-y-4">
            <p className="text-xs font-medium text-primary">Property Discovery</p>
            <h1 className="font-display text-4xl md:text-5xl font-bold text-foreground tracking-tight">
              Property Mandates &amp; Acquisition Briefs
            </h1>
            <p className="text-base md:text-lg text-muted-foreground leading-relaxed">
              Explore residential, commercial, land, mixed-use, and industrial property opportunities curated by Utedeco Global. Full pricing terms, survey coordinates, and statutory title disclosures are issued directly upon formal enquiry.
            </p>
          </div>
        </section>

        <section className="py-14 md:py-20 bg-background">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <PropertyCatalog properties={properties} />
          </div>
        </section>
      </main>

      <SiteFooter />
    </>
  )
}
