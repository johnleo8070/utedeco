import { getPublishedArticles } from '@/lib/data/blog'
import { buildMetadata, getBreadcrumbSchema, getWebPageSchema } from '@/lib/seo'
import { SiteHeader } from '@/components/SiteHeader'
import { SiteFooter } from '@/components/SiteFooter'
import { BlogIndex } from '@/components/BlogIndex'
import { JsonLd } from '@/components/JsonLd'

export const metadata = buildMetadata({
  title: 'Real Estate Insights & Property Guides | UTEDECO Properties',
  description:
    'Read practical Nigerian real estate buying checklists, construction tips, property management insights, and development guidance from UTEDECO Properties.',
  path: '/blog',
})

export default function BlogPage() {
  const articles = getPublishedArticles()

  return (
    <>
      <JsonLd
        data={getWebPageSchema({
          title: 'Insights & Guides | UTEDECO Properties',
          description: 'Real estate insights, buying checklists, and construction guides.',
          path: '/blog',
        })}
      />
      <JsonLd
        data={getBreadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Insights', path: '/blog' },
        ])}
      />
      <SiteHeader />

      <main className="overflow-x-clip">
        <section className="bg-card border-b border-border py-14 md:py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl space-y-4">
            <p className="text-xs font-medium text-primary">Insights &amp; Guides</p>
            <h1 className="font-display text-4xl md:text-5xl font-bold text-foreground tracking-tight">
              Real Estate, Development &amp; Property Advisory Guides
            </h1>
            <p className="text-base md:text-lg text-muted-foreground leading-relaxed">
              Practical perspectives covering property due diligence, building construction planning, asset management, and market fundamentals.
            </p>
          </div>
        </section>

        <section className="py-14 md:py-20 bg-background">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <BlogIndex articles={articles} />
          </div>
        </section>
      </main>

      <SiteFooter />
    </>
  )
}
