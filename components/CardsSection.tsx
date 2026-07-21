'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import Image from 'next/image'
import { ArrowRight } from 'lucide-react'
import { fadeUpVariants, containerVariants } from '@/lib/animations'

interface Card {
  id: string
  title: string
  description: string
  image: string
  icon?: React.ReactNode
  link?: { label: string; href: string }
  features?: string[]
}

interface CardsSectionProps {
  title: string
  subtitle?: string
  description?: string
  cards: Card[]
  cols?: 2 | 3 | 4
}

export function CardsSection({
  title,
  subtitle,
  description,
  cards,
  cols = 3,
}: CardsSectionProps) {
  const colsClass = {
    2: 'md:grid-cols-2',
    3: 'md:grid-cols-3',
    4: 'md:grid-cols-4',
  }

  return (
    <section className="py-16 md:py-24 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="text-center mb-12 md:mb-16"
        >
          {subtitle && (
            <motion.p
              variants={fadeUpVariants}
              custom={0}
              className="text-secondary font-semibold mb-2"
            >
              {subtitle}
            </motion.p>
          )}
          <motion.h2
            variants={fadeUpVariants}
            custom={1}
            className="text-4xl md:text-5xl font-bold text-foreground mb-4"
          >
            {title}
          </motion.h2>
          {description && (
            <motion.p
              variants={fadeUpVariants}
              custom={2}
              className="text-lg text-muted-foreground max-w-2xl mx-auto"
            >
              {description}
            </motion.p>
          )}
        </motion.div>

        {/* Cards Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className={`grid gap-8 ${colsClass[cols]}`}
        >
          {cards.map((card, i) => (
            <motion.div
              key={card.id}
              variants={fadeUpVariants}
              custom={i}
              whileHover={{ y: -8 }}
              className="group"
            >
              <div className="h-full rounded-xl overflow-hidden bg-card border border-border shadow-sm hover:shadow-xl transition-all duration-300">
                {/* Image */}
                <div className="relative h-48 md:h-56 overflow-hidden bg-muted">
                  <Image
                    src={card.image}
                    alt={card.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  {card.icon && (
                    <div className="absolute top-4 right-4 w-12 h-12 bg-primary rounded-full flex items-center justify-center shadow-lg">
                      {card.icon}
                    </div>
                  )}
                </div>

                {/* Content */}
                <div className="p-6 md:p-8 flex flex-col justify-between h-full">
                  <div>
                    <h3 className="text-xl md:text-2xl font-bold text-card-foreground mb-3">
                      {card.title}
                    </h3>
                    <p className="text-muted-foreground mb-4">{card.description}</p>

                    {card.features && card.features.length > 0 && (
                      <ul className="space-y-2 mb-6">
                        {card.features.map((feature, j) => (
                          <li key={j} className="flex items-center gap-2 text-sm text-muted-foreground">
                            <span className="w-1.5 h-1.5 bg-secondary rounded-full" />
                            {feature}
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>

                  {card.link && (
                    <motion.div
                      whileHover={{ x: 4 }}
                      className="flex items-center"
                    >
                      <Link
                        href={card.link.href}
                        className="flex items-center gap-2 text-primary font-semibold hover:gap-3 transition-all"
                      >
                        {card.link.label}
                        <ArrowRight className="w-4 h-4" />
                      </Link>
                    </motion.div>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
