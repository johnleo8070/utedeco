export interface NavItem {
  label: string
  href: string
}

const resolvedSiteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : '') ||
  (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : '') ||
  'https://www.utedeco.com.ng'
).replace(/\/$/, '')

export const SITE_CONFIG = {
  name: 'UTEDECO Global | UTEDECO Properties',
  shortBrand: 'UTEDECO',
  corporateEntity: 'UTEDECO GLOBAL LIMITED',
  commercialBrand: 'UTEDECO Properties',
  legalName: 'UTEDECO GLOBAL LIMITED',
  tagline: 'Building Value. Creating Opportunities. Developing Communities.',
  description:
    'UTEDECO Global Limited (operating commercially as UTEDECO Properties) is a Nigerian real estate, property development, construction, investment advisory, property management, and business consultancy company headquartered in Abuja.',
  url: resolvedSiteUrl,
  logo: {
    src: '/images/utedeco-logo.png',
    alt: 'UTEDECO Properties logo',
    width: 180,
    height: 54,
  },
  contact: {
    address: 'No. 52, Along 42 Road, Neighbourhood B, FHA Estate, Lugbe, Abuja, Nigeria',
    city: 'Abuja',
    country: 'Nigeria',
    countryCode: 'NG',
    phoneDisplay: '07031045001',
    phoneE164: '+2347031045001',
    whatsappUrl: 'https://wa.me/2347031045001',
    email: 'utedecoproperties@gmail.com',
    mapSearchUrl:
      'https://www.google.com/maps/search/?api=1&query=No.+52+42+Road+Neighbourhood+B+FHA+Estate+Lugbe+Abuja+Nigeria',
  },
  navItems: [
    { label: 'Home', href: '/' },
    { label: 'About Us', href: '/about' },
    { label: 'Services', href: '/services' },
    { label: 'Projects', href: '/projects' },
    { label: 'Properties', href: '/properties' },
    { label: 'Investors', href: '/investments' },
    { label: 'Partnerships', href: '/partnerships' },
    { label: 'Insights', href: '/blog' },
  ] as NavItem[],
  enquiryCategories: [
    { value: 'property-purchase', label: 'Property Purchase' },
    { value: 'property-development', label: 'Property Development' },
    { value: 'construction', label: 'Construction Services' },
    { value: 'investment-advisory', label: 'Investor Relations & Advisory' },
    { value: 'property-management', label: 'Property Management' },
    { value: 'business-consultancy', label: 'Business Consultancy' },
    { value: 'interior-exterior-design', label: 'Interior & Exterior Design' },
    { value: 'partnership', label: 'Partnership & Joint Venture' },
    { value: 'consultation-booking', label: 'Schedule Executive Consultation' },
    { value: 'general', label: 'General Enquiry' },
  ],
} as const

export type EnquiryCategoryValue = (typeof SITE_CONFIG.enquiryCategories)[number]['value']
