import type { Metadata } from 'next'
import AffiliateContent from './affiliate-content'

export const metadata: Metadata = {
  title: 'Affiliate Program | Utedeco Properties - Earn Commissions',
  description: 'Join our Affiliate Program and earn attractive commissions by referring clients for property purchases, land investments, and construction projects. No registration fee required.',
  openGraph: {
    title: 'Affiliate Program | Utedeco Properties',
    description: 'Earn commissions by referring clients to UTEDECO PROPERTIES. Join our growing network of trusted partners.',
  },
}

export default function Affiliate() {
  return <AffiliateContent />
}
