import { getPublishedProjects } from '@/lib/data/projects'
import { buildMetadata, getBreadcrumbSchema, getWebPageSchema } from '@/lib/seo'
import { SiteHeader } from '@/components/SiteHeader'
import { SiteFooter } from '@/components/SiteFooter'
import { ProjectPortfolio } from '@/components/ProjectPortfolio'
import { JsonLd } from '@/components/JsonLd'

export const metadata = buildMetadata({
  title: 'Projects Portfolio | Utedeco Global',
  description:
    'Explore completed projects, ongoing developments, development partnerships, and advisory engagements by Utedeco Global (UTEDECO GLOBAL LIMITED).',
  path: '/projects',
})

export default function ProjectsPage() {
  const projects = getPublishedProjects()

  return (
    <>
      <JsonLd
        data={getWebPageSchema({
          title: 'Projects Portfolio | Utedeco Global',
          description: 'Completed builds, ongoing developments, partnership reviews, and advisory field operations.',
          path: '/projects',
        })}
      />
      <JsonLd
        data={getBreadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Projects', path: '/projects' },
        ])}
      />
      <SiteHeader />

      <main className="overflow-x-clip">
        <section className="bg-card border-b border-border py-14 md:py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl space-y-4">
            <p className="text-xs font-medium text-primary">Projects Portfolio</p>
            <h1 className="font-display text-4xl md:text-5xl font-bold text-foreground tracking-tight">
              Completed Builds, Ongoing Works &amp; Development Mandates
            </h1>
            <p className="text-base md:text-lg text-muted-foreground leading-relaxed">
              Authentic site photography organized by development stage, location context, and Utedeco Global&apos;s direct operational role.
            </p>
          </div>
        </section>

        <section className="py-14 md:py-20 bg-background">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <ProjectPortfolio projects={projects} />
          </div>
        </section>
      </main>

      <SiteFooter />
    </>
  )
}
