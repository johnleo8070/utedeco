'use client'

import { useMemo, useState } from 'react'
import Link from 'next/link'
import { ArrowRight, Building2, Search } from 'lucide-react'
import type { PropertyListing, PropertyTransactionType, PropertyType } from '@/lib/data/properties'
import { ArchitecturalImage } from './ArchitecturalImage'

interface PropertyCatalogProps {
  properties: PropertyListing[]
}

const PROPERTY_TYPES: Array<'All' | PropertyType> = [
  'All',
  'Residential',
  'Commercial',
  'Land',
  'Mixed-Use',
  'Industrial',
]

const TRANSACTION_TYPES: Array<'All' | PropertyTransactionType> = [
  'All',
  'For Sale',
  'For Lease',
  'Joint Venture',
]

export function PropertyCatalog({ properties }: PropertyCatalogProps) {
  const [query, setQuery] = useState('')
  const [selectedType, setSelectedType] = useState<'All' | PropertyType>('All')
  const [selectedTransaction, setSelectedTransaction] = useState<'All' | PropertyTransactionType>('All')

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return properties.filter((item) => {
      if (selectedType !== 'All' && item.propertyType !== selectedType) return false
      if (selectedTransaction !== 'All' && item.transactionType !== selectedTransaction) return false
      if (!q) return true
      return (
        item.title.toLowerCase().includes(q) ||
        item.location.toLowerCase().includes(q) ||
        item.city.toLowerCase().includes(q) ||
        item.state.toLowerCase().includes(q)
      )
    })
  }, [properties, query, selectedType, selectedTransaction])

  return (
    <div className="space-y-8">
      <div className="bg-card border border-border rounded-lg p-4 md:p-5 space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
          <div className="md:col-span-5 relative">
            <Search
              className="w-4 h-4 text-muted-foreground absolute left-3.5 top-1/2 -translate-y-1/2"
              aria-hidden="true"
            />
            <label htmlFor="property-search" className="sr-only">
              Search properties by location or title
            </label>
            <input
              id="property-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by district, city, or property title..."
              className="w-full h-11 pl-10 pr-3.5 rounded-md border border-border bg-background text-sm focus:outline-none focus:border-primary"
            />
          </div>

          <div className="md:col-span-7 flex flex-wrap items-center gap-2">
            {PROPERTY_TYPES.map((type) => (
              <button
                key={type}
                type="button"
                onClick={() => setSelectedType(type)}
                className={`min-h-[38px] px-3.5 py-1.5 text-xs font-medium rounded-md border transition-colors whitespace-nowrap shrink-0 ${
                  selectedType === type
                    ? 'bg-primary text-primary-foreground border-primary'
                    : 'bg-background text-foreground border-border hover:border-primary/50'
                }`}
              >
                {type}
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-border">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs text-muted-foreground mr-1">Transaction:</span>
            {TRANSACTION_TYPES.map((tx) => (
              <button
                key={tx}
                type="button"
                onClick={() => setSelectedTransaction(tx)}
                className={`min-h-[34px] px-3 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                  selectedTransaction === tx
                    ? 'bg-muted text-foreground border border-primary/40'
                    : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                {tx}
              </button>
            ))}
          </div>
          <p className="text-xs text-muted-foreground tabular-nums">
            Showing {filtered.length} verified {filtered.length === 1 ? 'listing' : 'listings'}
          </p>
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="bg-card border border-border rounded-lg p-8 md:p-14 text-center max-w-3xl mx-auto">
          <div className="w-12 h-12 rounded-md bg-muted border border-border flex items-center justify-center mx-auto mb-5 text-primary">
            <Building2 className="w-6 h-6" aria-hidden="true" />
          </div>
          <h2 className="font-display text-2xl font-semibold text-foreground">
            Verified Property Listings Are Published Upon Direct Confirmation
          </h2>
          <p className="text-sm md:text-base text-muted-foreground mt-3 leading-relaxed max-w-xl mx-auto">
            {properties.length === 0
              ? 'Utedeco Global only publishes properties after title and availability verification. While verified listings are being prepared for publication, our advisory desk handles direct residential, commercial, and land acquisition mandates.'
              : 'No verified listings matched your current filter selection. Try adjusting your criteria or contact our team directly.'}
          </p>
          <div className="mt-7 flex flex-col sm:flex-row items-center justify-center gap-3">
            <Link
              href="/contact?service=property-purchase"
              className="min-h-[44px] inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-md bg-primary text-primary-foreground text-sm font-semibold hover:bg-primary/90 transition-colors"
            >
              Request Property Sourcing
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
            <Link
              href="/list-your-property"
              className="min-h-[44px] inline-flex items-center justify-center px-6 py-2.5 rounded-md border border-border bg-card text-foreground text-sm font-medium hover:border-primary transition-colors"
            >
              List Your Property With Utedeco Global
            </Link>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((property) => {
            const leadImage = property.images[0]
            return (
              <article
                key={property.id}
                className="bg-card border border-border rounded-lg overflow-hidden flex flex-col"
              >
                <ArchitecturalImage
                  src={leadImage?.src}
                  alt={leadImage?.alt || property.title}
                  isIllustrative={leadImage?.isIllustrative}
                  showPlaceholder={!leadImage}
                  placeholderTitle={property.title}
                />
                <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-xs text-muted-foreground">
                      <span>{property.propertyType}</span>
                      <span aria-hidden="true">&middot;</span>
                      <span>{property.transactionType}</span>
                      <span aria-hidden="true">&middot;</span>
                      <span>{property.status}</span>
                    </div>
                    <h2 className="font-display text-lg font-semibold text-foreground">
                      <Link href={`/properties/${property.slug}`} className="hover:text-primary transition-colors">
                        {property.title}
                      </Link>
                    </h2>
                    <p className="text-sm text-muted-foreground">
                      {property.location}, {property.city}
                    </p>
                    <p className="text-sm text-muted-foreground line-clamp-2">{property.summary}</p>
                  </div>

                  <div className="pt-4 border-t border-border flex items-center justify-between gap-3">
                    <span className="font-display text-base font-semibold text-primary tabular-nums">
                      {property.priceDisplay}
                    </span>
                    <Link
                      href={`/properties/${property.slug}`}
                      className="text-sm font-medium text-primary hover:underline inline-flex items-center gap-1"
                    >
                      View Details
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </article>
            )
          })}
        </div>
      )}
    </div>
  )
}
