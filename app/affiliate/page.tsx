import { buildMetadata, getBreadcrumbSchema, getWebPageSchema } from '@/lib/seo'
import { JsonLd } from '@/components/JsonLd'
import AffiliateContent from './affiliate-content'

export const metadata = buildMetadata({
  title: 'Affiliate Program | UTEDECO Properties',
  description:
    'Join the UTEDECO Properties Affiliate Network to refer prospective property buyers, landowners, and project clients across Nigeria.',
  path: '/affiliate',
})

export default function AffiliatePage() {
  return (
    <>
      <JsonLd
        data={getWebPageSchema({
          title: 'Affiliate Program | UTEDECO Properties',
          description: 'Referral partnership program with UTEDECO Properties.',
          path: '/affiliate',
        })}
      />
      <JsonLd
        data={getBreadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Affiliate Program', path: '/affiliate' },
        ])}
      />
      <AffiliateContent />
    </>
  )
}
