import { CheckCircle2 } from 'lucide-react'
import { buildMetadata, getBreadcrumbSchema, getWebPageSchema } from '@/lib/seo'
import { SiteHeader } from '@/components/SiteHeader'
import { SiteFooter } from '@/components/SiteFooter'
import { ListPropertyPathways } from '@/components/ListPropertyPathways'
import { JsonLd } from '@/components/JsonLd'

export const metadata = buildMetadata({
  title: 'List Your Property With UTEDECO | UTEDECO Properties',
  description:
    'Submit your residential, commercial, or land asset for verification and structured marketing, or collaborate with UTEDECO Properties as an agent, developer, or landowner partner.',
  path: '/list-your-property',
})

export default function ListYourPropertyPage() {
  return (
    <>
      <JsonLd
        data={getWebPageSchema({
          title: 'List Your Property With UTEDECO',
          description: 'Property owner submission and agent/developer partnership pathways.',
          path: '/list-your-property',
        })}
      />
      <JsonLd
        data={getBreadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'List Your Property', path: '/list-your-property' },
        ])}
      />
      <SiteHeader />

      <main className="overflow-x-clip">
        <section className="bg-card border-b border-border py-14 md:py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-7 space-y-4">
              <p className="text-xs font-medium text-primary">Property Onboarding</p>
              <h1 className="font-display text-4xl md:text-5xl font-bold text-foreground tracking-tight">
                List Your Property With UTEDECO
              </h1>
              <p className="text-base md:text-lg text-muted-foreground leading-relaxed">
                Submit a verified property for sales, leasing, management, or joint-venture development—or apply to collaborate with UTEDECO Properties as a brokerage or development partner.
              </p>
            </div>
            <div className="lg:col-span-5 bg-background border border-border rounded-lg p-6 space-y-3">
              <h2 className="font-display text-base font-semibold text-foreground">
                Verification Process
              </h2>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-primary shrink-0 mt-0.5" aria-hidden="true" />
                  <span>Direct contact review by our Abuja property desk</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-primary shrink-0 mt-0.5" aria-hidden="true" />
                  <span>Physical site inspection and title status confirmation</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-primary shrink-0 mt-0.5" aria-hidden="true" />
                  <span>Published online only after management approval</span>
                </li>
              </ul>
            </div>
          </div>
        </section>

        <section className="py-14 md:py-20 bg-background">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <ListPropertyPathways />
          </div>
        </section>
      </main>

      <SiteFooter />
    </>
  )
}
