'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { fadeUpVariants, containerVariants } from '@/lib/animations'

interface CTAProps {
  title: string
  description?: string
  buttons: Array<{ label: string; href: string; variant: 'primary' | 'secondary' }>
}

export function CTA({ title, description, buttons }: CTAProps) {
  return (
    <section className="py-16 md:py-24 bg-gradient-to-r from-primary via-primary/95 to-primary relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 right-0 w-96 h-96 bg-secondary rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-white rounded-full blur-3xl" />
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="text-center"
        >
          <motion.h2
            variants={fadeUpVariants}
            custom={0}
            className="text-4xl md:text-6xl font-bold text-white mb-6"
          >
            {title}
          </motion.h2>

          {description && (
            <motion.p
              variants={fadeUpVariants}
              custom={1}
              className="text-xl text-white/90 mb-8"
            >
              {description}
            </motion.p>
          )}

          <motion.div
            variants={fadeUpVariants}
            custom={2}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            {buttons.map((button, i) => (
              <motion.div
                key={`${button.href}-${i}`}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Link
                  href={button.href}
                  className={`inline-block px-8 py-4 rounded-lg font-semibold transition-all ${
                    button.variant === 'primary'
                      ? 'bg-secondary text-charcoal hover:shadow-xl hover:shadow-secondary/30'
                      : 'bg-white text-primary hover:bg-gray-50'
                  }`}
                >
                  {button.label}
                </Link>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
