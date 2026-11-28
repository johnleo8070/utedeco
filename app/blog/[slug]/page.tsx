import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { getArticleBySlug, getPublishedArticles } from '@/lib/data/blog'
import { SERVICES } from '@/lib/data/services'
import { SITE_CONFIG } from '@/lib/site-config'
import { buildCanonicalUrl, buildMetadata, getBreadcrumbSchema } from '@/lib/seo'
import { SiteHeader } from '@/components/SiteHeader'
import { SiteFooter } from '@/components/SiteFooter'
import { ArchitecturalImage } from '@/components/ArchitecturalImage'
import { JsonLd } from '@/components/JsonLd'

export function generateStaticParams() {
  return getPublishedArticles().map((article) => ({ slug: article.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const article = getArticleBySlug(slug)
  if (!article) {
    return buildMetadata({
      title: 'Article Not Found | UTEDECO Properties',
      description: 'Requested article was not found.',
      path: `/blog/${slug}`,
      noIndex: true,
    })
  }

  return buildMetadata({
    title: `${article.title} | UTEDECO Properties`,
    description: article.excerpt,
    path: `/blog/${article.slug}`,
    type: 'article',
    image: article.coverImage,
  })
}

export default async function BlogArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const article = getArticleBySlug(slug)
  if (!article) notFound()

  const relatedServices = SERVICES.filter((s) => article.relatedServiceSlugs.includes(s.slug))
  const relatedArticles = getPublishedArticles()
    .filter((item) => item.slug !== article.slug)
    .slice(0, 2)

  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: article.title,
    description: article.excerpt,
    author: {
      '@type': 'Organization',
      name: article.author,
    },
    publisher: {
      '@type': 'Organization',
      name: SITE_CONFIG.name,
      url: SITE_CONFIG.url,
    },
    image: `${SITE_CONFIG.url}${article.coverImage}`,
    mainEntityOfPage: buildCanonicalUrl(`/blog/${article.slug}`),
  }

  return (
    <>
      <JsonLd data={articleSchema} />
      <JsonLd
        data={getBreadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Insights', path: '/blog' },
          { name: article.title, path: `/blog/${article.slug}` },
        ])}
      />
      <SiteHeader />

      <main className="overflow-x-clip bg-background">
        <article className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16 space-y-10">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-primary transition-colors"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            All Insights &amp; Guides
          </Link>

          <header className="max-w-4xl space-y-4">
            <div className="flex flex-wrap items-center gap-2 text-xs md:text-sm text-muted-foreground">
              <span>{article.category}</span>
              <span aria-hidden="true">&middot;</span>
              <span>{article.publishedAt}</span>
              <span aria-hidden="true">&middot;</span>
              <span>{article.readTime}</span>
              <span aria-hidden="true">&middot;</span>
              <span>By {article.author}</span>
            </div>
            <h1 className="font-display text-3xl md:text-5xl font-bold text-foreground tracking-tight">
              {article.title}
            </h1>
            <p className="text-base md:text-lg text-muted-foreground leading-relaxed">
              {article.excerpt}
            </p>
          </header>

          <ArchitecturalImage
            src={article.coverImage}
            alt={article.coverImageAlt}
            isIllustrative={article.coverIsIllustrative}
            illustrativeLabel="Illustrative editorial visual"
            containerClassName="aspect-[21/9] max-h-[440px] rounded-lg"
            priority
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start pt-2">
            <aside className="lg:col-span-4 space-y-6 lg:sticky lg:top-24">
              <div className="bg-card border border-border rounded-lg p-5 space-y-3">
                <h2 className="font-display text-sm font-semibold text-foreground">
                  Table of Contents
                </h2>
                <nav aria-label="Article table of contents">
                  <ul className="space-y-2 text-sm">
                    {article.sections.map((section) => (
                      <li key={section.id}>
                        <a
                          href={`#${section.id}`}
                          className="text-muted-foreground hover:text-primary transition-colors block"
                        >
                          {section.heading}
                        </a>
                      </li>
                    ))}
                  </ul>
                </nav>
              </div>

              {relatedServices.length > 0 && (
                <div className="bg-card border border-border rounded-lg p-5 space-y-3">
                  <h2 className="font-display text-sm font-semibold text-foreground">
                    Related UTEDECO Services
                  </h2>
                  <ul className="space-y-2.5 text-sm">
                    {relatedServices.map((service) => (
                      <li key={service.slug}>
                        <Link
                          href={`/services/${service.slug}`}
                          className="text-primary hover:underline font-medium flex items-center justify-between"
                        >
                          <span>{service.title}</span>
                          <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </aside>

            <div className="lg:col-span-8 space-y-10">
              {article.sections.map((section) => (
                <section key={section.id} id={section.id} className="scroll-mt-24 space-y-4">
                  <h2 className="font-display text-2xl font-bold text-foreground">
                    {section.heading}
                  </h2>
                  {section.paragraphs.map((para, idx) => (
                    <p key={idx} className="text-base text-muted-foreground leading-relaxed">
                      {para}
                    </p>
                  ))}
                  {section.bullets && (
                    <ul className="list-disc list-inside space-y-2 text-sm md:text-base text-foreground pt-1">
                      {section.bullets.map((bullet) => (
                        <li key={bullet}>{bullet}</li>
                      ))}
                    </ul>
                  )}
                </section>
              ))}

              <div className="bg-card border border-border rounded-lg p-6 md:p-8 space-y-3">
                <h2 className="font-display text-xl font-semibold text-foreground">
                  Need Direct Guidance on a Property or Construction Plan?
                </h2>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Speak with UTEDECO Properties in Lugbe, Abuja regarding property verification, acquisition, or development planning.
                </p>
                <div className="pt-2">
                  <Link
                    href="/contact"
                    className="min-h-[44px] inline-flex items-center gap-2 px-5 py-2.5 rounded-md bg-primary text-primary-foreground text-sm font-semibold hover:bg-primary/90 transition-colors"
                  >
                    Contact Our Advisory Desk
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </article>

        {relatedArticles.length > 0 && (
          <section className="py-14 bg-card border-t border-border">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
              <h2 className="font-display text-2xl font-bold text-foreground">Continue Reading</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {relatedArticles.map((item) => (
                  <article key={item.slug} className="bg-background border border-border rounded-lg p-6 space-y-2">
                    <p className="text-xs text-muted-foreground">
                      {item.category} · {item.readTime}
                    </p>
                    <h3 className="font-display text-lg font-semibold text-foreground">
                      <Link href={`/blog/${item.slug}`} className="hover:text-primary">
                        {item.title}
                      </Link>
                    </h3>
                    <p className="text-sm text-muted-foreground">{item.excerpt}</p>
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
