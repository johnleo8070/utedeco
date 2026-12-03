import { buildMetadata, getBreadcrumbSchema, getWebPageSchema } from '@/lib/seo'
import { JsonLd } from '@/components/JsonLd'
import AffiliateContent from './affiliate-content'

export const metadata = buildMetadata({
  title: 'Affiliate Program | Utedeco Global',
  description:
    'Join the Utedeco Global (UTEDECO GLOBAL LIMITED) Affiliate Network to refer prospective property buyers, landowners, and project clients.',
  path: '/affiliate',
})

export default function AffiliatePage() {
  return (
    <>
      <JsonLd
        data={getWebPageSchema({
          title: 'Affiliate Program | Utedeco Global',
          description: 'Referral partnership program with Utedeco Global (UTEDECO GLOBAL LIMITED).',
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
