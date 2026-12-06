'use client'

import { useState } from 'react'
import Image from 'next/image'
import { Building2 } from 'lucide-react'

interface ArchitecturalImageProps {
  src?: string
  mobileSrc?: string
  alt: string
  width?: number
  height?: number
  fill?: boolean
  sizes?: string
  priority?: boolean
  className?: string
  containerClassName?: string
  isIllustrative?: boolean
  illustrativeLabel?: string
  showPlaceholder?: boolean
  placeholderTitle?: string
  placeholderSubtitle?: string
}

export function ArchitecturalImage({
  src,
  mobileSrc,
  alt,
  width = 1376,
  height = 774,
  fill = true,
  sizes = '(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw',
  priority = false,
  className = 'object-cover',
  containerClassName = 'aspect-[4/3]',
  showPlaceholder = false,
  placeholderTitle = 'Utedeco Global Portfolio',
  placeholderSubtitle = 'Property documentation available on request',
}: ArchitecturalImageProps) {
  const [hasError, setHasError] = useState(false)
  const shouldRenderFallback = showPlaceholder || !src || hasError

  return (
    <div
      className={`relative overflow-hidden bg-muted border border-border ${containerClassName}`}
    >
      {shouldRenderFallback ? (
        <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-muted via-background to-muted">
          <div className="w-12 h-12 rounded-md border border-border bg-card flex items-center justify-center mb-4 text-primary">
            <Building2 className="w-6 h-6" aria-hidden="true" />
          </div>
          <p className="font-display text-sm font-semibold text-foreground">
            {placeholderTitle}
          </p>
          <p className="text-xs text-muted-foreground mt-1 max-w-xs">
            {placeholderSubtitle}
          </p>
        </div>
      ) : mobileSrc ? (
        <picture className="block w-full h-full">
          <source media="(max-width: 767px)" srcSet={mobileSrc} type="image/webp" />
          <source media="(min-width: 768px)" srcSet={src} type="image/webp" />
          <img
            src={src}
            alt={alt}
            width={width}
            height={height}
            loading={priority ? 'eager' : 'lazy'}
            decoding={priority ? 'sync' : 'async'}
            fetchPriority={priority ? 'high' : undefined}
            referrerPolicy="no-referrer"
            onError={() => setHasError(true)}
            className={`w-full h-full ${className}`}
          />
        </picture>
      ) : fill ? (
        <Image
          src={src}
          alt={alt}
          fill
          sizes={sizes}
          priority={priority}
          loading={priority ? 'eager' : 'lazy'}
          referrerPolicy="no-referrer"
          onError={() => setHasError(true)}
          className={className}
        />
      ) : (
        <Image
          src={src}
          alt={alt}
          width={width}
          height={height}
          sizes={sizes}
          priority={priority}
          loading={priority ? 'eager' : 'lazy'}
          referrerPolicy="no-referrer"
          onError={() => setHasError(true)}
          className={className}
        />
      )}
    </div>
  )
}
