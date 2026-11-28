import Link from 'next/link'
import { ArrowRight, CheckCircle2 } from 'lucide-react'
import { SiteHeader } from '@/components/SiteHeader'
import { SiteFooter } from '@/components/SiteFooter'
import { ArchitecturalImage } from '@/components/ArchitecturalImage'
import { AffiliateForm } from '@/components/AffiliateForm'

export default function AffiliateContent() {
  const steps = [
    {
      number: '01',
      title: 'Submit Registration',
      description: 'Complete the affiliate application form with accurate contact and background details.',
    },
    {
      number: '02',
      title: 'Verification & Briefing',
      description: 'Our partnership desk reviews your profile and confirms engagement guidelines.',
    },
    {
      number: '03',
      title: 'Refer Qualified Clients',
      description: 'Introduce prospective property buyers, corporate tenants, or development clients.',
    },
    {
      number: '04',
      title: 'Agreed Commission Settlement',
      description: 'Earn agreed referral compensation once introduced transactions formally close.',
    },
  ]

  return (
    <>
      <SiteHeader />
      <main className="overflow-x-clip">
        <section className="bg-card border-b border-border py-14 md:py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 space-y-5">
              <p className="text-xs font-medium text-primary">Affiliate Network</p>
              <h1 className="font-display text-4xl md:text-5xl font-bold text-foreground tracking-tight">
                Refer Clients to UTEDECO Properties
              </h1>
              <p className="text-base md:text-lg text-muted-foreground leading-relaxed">
                Real estate consultants, digital marketers, and independent connectors can apply to collaborate on verified property purchases and development mandates. Looking for corporate or joint-venture partnerships? Visit our{' '}
                <Link href="/partnerships" className="text-primary underline">
                  Partnerships page
                </Link>
                .
              </p>
              <div className="flex flex-wrap gap-3">
                <a
                  href="#affiliate-register"
                  className="min-h-[46px] inline-flex items-center gap-2 px-6 py-3 rounded-md bg-primary text-primary-foreground text-sm font-semibold hover:bg-primary/90 transition-colors"
                >
                  Apply as an Affiliate
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </a>
                <Link
                  href="/partnerships"
                  className="min-h-[46px] inline-flex items-center px-5 py-3 rounded-md border border-border bg-background text-sm font-medium text-foreground hover:border-primary transition-colors"
                >
                  Explore Strategic Partnerships
                </Link>
              </div>
            </div>
            <div className="lg:col-span-6">
              <ArchitecturalImage
                src="/images/affiliate-hero.png"
                alt="Illustrative real estate professionals reviewing partnership opportunities"
                priority
                isIllustrative
                illustrativeLabel="Illustrative collaboration visual"
                containerClassName="aspect-[16/10] rounded-lg"
              />
            </div>
          </div>
        </section>

        <section className="py-16 bg-background border-b border-border">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
            <h2 className="font-display text-3xl font-bold text-foreground">How Referral Collaboration Works</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {steps.map((step) => (
                <div key={step.number} className="bg-card border border-border rounded-lg p-6 space-y-2.5">
                  <p className="font-mono text-xs text-primary tabular-nums">{step.number}</p>
                  <h3 className="font-display text-lg font-semibold text-foreground">{step.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{step.description}</p>
                </div>
              ))}
            </div>
            <div className="bg-card border border-border rounded-lg p-5 flex items-start gap-3 text-sm text-muted-foreground">
              <CheckCircle2 className="w-4 h-4 text-primary shrink-0 mt-0.5" aria-hidden="true" />
              <span>
                No registration fee is required. Submission of this application initiates review and does not automatically establish an agency agreement.
              </span>
            </div>
          </div>
        </section>

        <section id="affiliate-register" className="py-16 md:py-22 bg-card">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
            <h2 className="font-display text-3xl font-bold text-foreground">Affiliate Registration Form</h2>
            <AffiliateForm />
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  )
}
