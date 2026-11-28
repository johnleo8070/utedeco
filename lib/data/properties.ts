export type PropertyType =
  | 'Residential'
  | 'Commercial'
  | 'Land'
  | 'Mixed-Use'
  | 'Industrial'

export type PropertyTransactionType = 'For Sale' | 'For Lease' | 'Joint Venture'

export interface PropertyListing {
  id: string
  slug: string
  title: string
  propertyType: PropertyType
  transactionType: PropertyTransactionType
  location: string
  city: string
  state: string
  priceDisplay: string
  priceNumeric?: number
  bedrooms?: number
  bathrooms?: number
  areaSqm?: number
  status: 'Available' | 'Under Offer' | 'Sold'
  approved: boolean
  featured: boolean
  summary: string
  description: string
  features: string[]
  titleDocument?: string
  images: Array<{
    src: string
    alt: string
    isIllustrative?: boolean
  }>
}

// Intentionally empty until UTEDECO management supplies verified property listings.
// Do not add fabricated properties or fictional listings.
export const VERIFIED_PROPERTIES: PropertyListing[] = []

export function getApprovedProperties(): PropertyListing[] {
  return VERIFIED_PROPERTIES.filter((property) => property.approved)
}

export function getPropertyBySlug(slug: string): PropertyListing | undefined {
  return VERIFIED_PROPERTIES.find((property) => property.approved && property.slug === slug)
}
