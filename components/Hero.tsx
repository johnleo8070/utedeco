'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import Image from 'next/image'
import { fadeUpVariants, containerVariants } from '@/lib/animations'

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
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-black/40" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-20">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className={`space-y-8 ${textAlign === 'right' ? 'ml-auto max-w-3xl' : ''}`}
        >
          {/* Subtitle Badge */}
          <motion.div variants={fadeUpVariants} custom={0}>
            <span className="inline-block px-4 py-1.5 bg-secondary text-charcoal rounded-full text-sm font-semibold">
              {subtitle}
            </span>
          </motion.div>

          {/* Main Title */}
          <motion.h1
            variants={fadeUpVariants}
            custom={1}
            className="text-5xl md:text-7xl font-bold text-white leading-tight text-balance"
          >
            {title}
          </motion.h1>

          {/* Description */}
          <motion.p
            variants={fadeUpVariants}
            custom={2}
            className="text-xl text-gray-100 max-w-2xl"
          >
            {description}
          </motion.p>

          {/* Buttons */}
          {buttons && (
            <motion.div
              variants={fadeUpVariants}
              custom={3}
              className="flex flex-col sm:flex-row gap-4 pt-4"
            >
              {buttons.map((button, i) => (
                <motion.div
                  key={button.href}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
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
                </motion.div>
              ))}
            </motion.div>
          )}
        </motion.div>
      </div>
    </div>
  )
}
