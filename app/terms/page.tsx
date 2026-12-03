import { buildMetadata, getBreadcrumbSchema, getWebPageSchema } from '@/lib/seo'
import { SITE_CONFIG } from '@/lib/site-config'
import { SiteHeader } from '@/components/SiteHeader'
import { SiteFooter } from '@/components/SiteFooter'
import { JsonLd } from '@/components/JsonLd'

export const metadata = buildMetadata({
  title: 'Terms of Service | Utedeco Global',
  description:
    'Review the Terms of Service governing website access, property information disclaimers, user submissions, and Nigerian governing law for Utedeco Global (UTEDECO GLOBAL LIMITED).',
  path: '/terms',
})

const TERMS_SECTIONS = [
  {
    number: '01',
    title: 'About Utedeco Global',
    paragraphs: [
      'Utedeco Global (registered corporate entity UTEDECO GLOBAL LIMITED) is a Nigerian company providing real estate development, property investment, construction and project management, marketing and advisory, joint ventures, and asset management services.',
      'This website provides corporate information and enables prospective clients, investors, property owners, and partners to submit verified enquiries.',
    ],
  },
  {
    number: '02',
    title: 'Acceptance of Terms',
    paragraphs: [
      'By accessing or using this website, you confirm that you are at least 18 years of age (or legally authorized to act), will use this website strictly for lawful purposes, and agree to comply with applicable Nigerian laws and regulations.',
    ],
  },
  {
    number: '03',
    title: 'Scope of Services',
    paragraphs: [
      'Services described across this website—including real estate development, property investment, construction and project management, real estate marketing and advisory, joint ventures, and property management—are subject to project feasibility, availability, location, and formal written agreements executed by UTEDECO GLOBAL LIMITED.',
    ],
  },
  {
    number: '04',
    title: 'Property Listings & Information Disclaimer',
    paragraphs: [
      'Information displayed on this website—including descriptions, specifications, pricing, availability, and project imagery—is provided for general informational purposes and does not constitute a binding offer.',
      'Prospective buyers, tenants, investors, and partners are encouraged to confirm current specifications directly with UTEDECO GLOBAL LIMITED and engage independent legal and survey professionals prior to executing transactions.',
    ],
  },
  {
    number: '05',
    title: 'Investment Disclaimer',
    paragraphs: [
      'Real estate transactions and development projects carry commercial and market risks. Website content does not constitute personalized financial, tax, or legal advice.',
    ],
  },
  {
    number: '06',
    title: 'User Submissions & Partnerships',
    paragraphs: [
      'Property submissions, partnership applications, and enquiries must be accurate and authorized. Submitting a property or partnership form initiates internal review and does not automatically establish an agency mandate, joint venture, or binding contract.',
    ],
  },
  {
    number: '07',
    title: 'Intellectual Property & Acceptable Use',
    paragraphs: [
      'All proprietary text, trademarks, logos, layouts, and verified brand assets belong to or are licensed by UTEDECO GLOBAL LIMITED and may not be copied or redistributed without prior written consent. Automated scraping, unauthorized access attempts, or malicious uploads are strictly prohibited.',
    ],
  },
  {
    number: '08',
    title: 'Limitation of Liability & Governing Law',
    paragraphs: [
      'To the fullest extent permitted by law, UTEDECO GLOBAL LIMITED is not liable for indirect or consequential damages resulting from website use or reliance on general website content.',
      'These Terms are governed by the laws of the Federal Republic of Nigeria, and any disputes shall be subject to the jurisdiction of competent Nigerian courts.',
    ],
  },
]

export default function TermsPage() {
  return (
    <>
      <JsonLd
        data={getWebPageSchema({
          title: 'Terms of Service | Utedeco Global',
          description: 'Terms of Service for Utedeco Global (UTEDECO GLOBAL LIMITED).',
          path: '/terms',
        })}
      />
      <JsonLd
        data={getBreadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Terms of Service', path: '/terms' },
        ])}
      />
      <SiteHeader />

      <main className="overflow-x-clip bg-background">
        <section className="bg-card border-b border-border py-14 md:py-20">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-3">
            <p className="text-xs font-medium text-primary">Legal &amp; Governance</p>
            <h1 className="font-display text-4xl md:text-5xl font-bold text-foreground">
              Terms of Service
            </h1>
            <p className="text-sm text-muted-foreground">Last Updated: July 17, 2026</p>
            <p className="text-base text-muted-foreground leading-relaxed pt-2">
              These Terms govern your access to and use of the Utedeco Global (UTEDECO GLOBAL LIMITED) website and online submission channels.
            </p>
          </div>
        </section>

        <section className="py-14 md:py-20">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
            {TERMS_SECTIONS.map((section) => (
              <article
                key={section.number}
                className="bg-card border border-border rounded-lg p-6 md:p-8 space-y-3"
              >
                <div className="flex items-baseline gap-3">
                  <span className="font-mono text-xs text-primary tabular-nums">{section.number}</span>
                  <h2 className="font-display text-xl md:text-2xl font-semibold text-foreground">
                    {section.title}
                  </h2>
                </div>
                {section.paragraphs.map((para, idx) => (
                  <p key={idx} className="text-sm md:text-base text-muted-foreground leading-relaxed">
                    {para}
                  </p>
                ))}
              </article>
            ))}

            <article className="bg-card border border-border rounded-lg p-6 md:p-8 space-y-3">
              <div className="flex items-baseline gap-3">
                <span className="font-mono text-xs text-primary tabular-nums">09</span>
                <h2 className="font-display text-xl md:text-2xl font-semibold text-foreground">
                  Contact Information
                </h2>
              </div>
              <div className="text-sm space-y-1.5 text-foreground">
                <p className="font-semibold">{SITE_CONFIG.legalName}</p>
                <p className="text-muted-foreground">{SITE_CONFIG.contact.address}</p>
                <p>
                  Phone:{' '}
                  <a href={`tel:${SITE_CONFIG.contact.phoneE164}`} className="text-primary hover:underline">
                    {SITE_CONFIG.contact.phoneDisplay}
                  </a>
                </p>
                <p>
                  Email:{' '}
                  <a href={`mailto:${SITE_CONFIG.contact.email}`} className="text-primary hover:underline">
                    {SITE_CONFIG.contact.email}
                  </a>
                </p>
              </div>
            </article>
          </div>
        </section>
      </main>

      <SiteFooter />
    </>
  )
}
