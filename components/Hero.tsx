'use client'

import Link from 'next/link'
import Image from 'next/image'

interface HeroProps {
  title: string
  subtitle: string
  description: string
  image: string
  buttons?: Array<{ label: string; href: string; variant: 'primary' | 'secondary' }>
  imageAlt?: string
  textAlign?: 'left' | 'right'
}

export function Hero({
  title,
  subtitle,
  description,
  image,
  buttons,
  imageAlt = 'Hero Image',
  textAlign = 'left',
}: HeroProps) {
  return (
    <div className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src={image}
          alt={imageAlt}
          fill
          sizes="100vw"
          loading="eager"
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-black/40" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-20">
        <div
          className={`space-y-8 ${textAlign === 'right' ? 'ml-auto max-w-3xl' : ''}`}
        >
          {/* Subtitle Badge */}
          <div>
            <span className="inline-block px-4 py-1.5 bg-secondary text-charcoal rounded-full text-sm font-semibold">
              {subtitle}
            </span>
          </div>

          {/* Main Title */}
          <h1 className="text-5xl md:text-7xl font-bold text-white leading-tight text-balance">
            {title}
          </h1>

          {/* Description */}
          <p className="text-xl text-gray-100 max-w-2xl">
            {description}
          </p>

          {/* Buttons */}
          {buttons && (
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              {buttons.map((button) => (
                <div key={button.href}>
                  <Link
                    href={button.href}
                    className={`inline-block px-8 py-4 rounded-lg font-semibold transition-all ${
                      button.variant === 'primary'
                        ? 'bg-primary text-white hover:shadow-xl hover:shadow-primary/20'
                        : 'bg-white text-primary hover:bg-gray-100'
                    }`}
                  >
                    {button.label}
                  </Link>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
