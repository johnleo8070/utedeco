import { buildMetadata, getBreadcrumbSchema, getWebPageSchema } from '@/lib/seo'
import { SITE_CONFIG } from '@/lib/site-config'
import { SiteHeader } from '@/components/SiteHeader'
import { SiteFooter } from '@/components/SiteFooter'
import { JsonLd } from '@/components/JsonLd'

export const metadata = buildMetadata({
  title: 'Privacy Policy | Utedeco Global',
  description:
    'Read how Utedeco Global (UTEDECO GLOBAL LIMITED) collects, processes, protects, and retains personal information.',
  path: '/privacy',
})

const SECTIONS = [
  {
    number: '01',
    title: 'Information We Collect',
    subsections: [
      {
        heading: 'Personal Information',
        content: 'When you contact us, request information, or submit property/partnership records, we may collect:',
        items: [
          'Full Name',
          'Email Address',
          'Phone and WhatsApp Numbers',
          'Residential, Property, or Business Address (where applicable)',
          'Property details, pricing preferences, and uploaded media or supporting documents',
          'Company name and occupation (for corporate or partnership enquiries)',
          'Any information you voluntarily provide through forms or email',
        ],
      },
      {
        heading: 'Non-Personal Information',
        content: 'Standard technical logs and analytics may record:',
        items: [
          'IP Address (used for security and rate limiting)',
          'Browser type, device category, and operating system',
          'Pages visited and referral source',
        ],
      },
    ],
  },
  {
    number: '02',
    title: 'How We Use Your Information',
    content:
      'We use your information to respond to enquiries, verify property or partnership submissions, coordinate property inspections, prepare quotations and proposals, improve website reliability, communicate updates where requested, and comply with legal and regulatory obligations.',
  },
  {
    number: '03',
    title: 'Cookies',
    content:
      'Our website may use essential cookies and analytics technologies to maintain core functionality and measure traffic. You may adjust cookie controls in your browser settings.',
  },
  {
    number: '04',
    title: 'Information Sharing',
    content:
      'Utedeco Global (UTEDECO GLOBAL LIMITED) does not sell, rent, or trade your personal information. We share data only when strictly required with professional consultants, licensed surveyors, legal advisers, financial institutions, technology infrastructure providers, or statutory authorities where required by law.',
  },
  {
    number: '05',
    title: 'Data Security & Retention',
    content:
      'We apply technical and organizational safeguards to protect submitted records against unauthorized access, misuse, or disclosure, and retain records only for as long as necessary to deliver services or fulfill statutory requirements.',
  },
  {
    number: '06',
    title: 'Your Rights',
    content:
      'Subject to applicable Nigerian data protection laws, you may request access to, correction of, or deletion of personal information we hold about you, or withdraw consent for marketing updates.',
  },
  {
    number: '07',
    title: 'Changes to This Policy',
    content:
      'We may update this Privacy Policy periodically to reflect operational or statutory changes. Updates take effect when published on this page.',
  },
]

export default function PrivacyPolicyPage() {
  return (
    <>
      <JsonLd
        data={getWebPageSchema({
          title: 'Privacy Policy | Utedeco Global',
          description: 'Privacy Policy for Utedeco Global (UTEDECO GLOBAL LIMITED).',
          path: '/privacy',
        })}
      />
      <JsonLd
        data={getBreadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Privacy Policy', path: '/privacy' },
        ])}
      />
      <SiteHeader />

      <main className="overflow-x-clip bg-background">
        <section className="bg-card border-b border-border py-14 md:py-20">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-3">
            <p className="text-xs font-medium text-primary">Legal &amp; Governance</p>
            <h1 className="font-display text-4xl md:text-5xl font-bold text-foreground">
              Privacy Policy
            </h1>
            <p className="text-sm text-muted-foreground">Effective Date: July 17, 2026</p>
            <p className="text-base text-muted-foreground leading-relaxed pt-2">
              This Privacy Policy explains how Utedeco Global (registered corporate entity UTEDECO GLOBAL LIMITED) collects, uses, safeguards, and processes personal information provided through our website.
            </p>
          </div>
        </section>

        <section className="py-14 md:py-20">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
            {SECTIONS.map((section) => (
              <article
                key={section.number}
                className="bg-card border border-border rounded-lg p-6 md:p-8 space-y-4"
              >
                <div className="flex items-baseline gap-3">
                  <span className="font-mono text-xs text-primary tabular-nums">{section.number}</span>
                  <h2 className="font-display text-xl md:text-2xl font-semibold text-foreground">
                    {section.title}
                  </h2>
                </div>

                {section.subsections ? (
                  <div className="space-y-5">
                    {section.subsections.map((sub) => (
                      <div key={sub.heading} className="space-y-2">
                        <h3 className="font-display text-base font-semibold text-foreground">
                          {sub.heading}
                        </h3>
                        <p className="text-sm text-muted-foreground">{sub.content}</p>
                        <ul className="list-disc list-inside space-y-1.5 text-sm text-muted-foreground">
                          {sub.items.map((item) => (
                            <li key={item}>{item}</li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-sm md:text-base text-muted-foreground leading-relaxed">
                    {section.content}
                  </p>
                )}
              </article>
            ))}

            <article className="bg-card border border-border rounded-lg p-6 md:p-8 space-y-3">
              <div className="flex items-baseline gap-3">
                <span className="font-mono text-xs text-primary tabular-nums">08</span>
                <h2 className="font-display text-xl md:text-2xl font-semibold text-foreground">
                  Contact Information
                </h2>
              </div>
              <p className="text-sm text-muted-foreground">
                Questions regarding this Privacy Policy or data requests may be addressed to:
              </p>
              <div className="text-sm space-y-1.5 text-foreground pt-1">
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
