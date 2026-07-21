'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { fadeUpVariants, containerVariants } from '@/lib/animations'

interface GalleryItem {
  id: string
  title: string
  category: string
  location: string
  description: string
  image: string
  imageAlt: string
  status: 'completed' | 'ongoing' | 'upcoming'
  amenities: string[]
  link?: { label: string; href: string }
}

interface GalleryProps {
  title: string
  subtitle?: string
  items: GalleryItem[]
  columns?: 2 | 3
}

export function Gallery({ title, subtitle, items, columns = 3 }: GalleryProps) {
  const colsClass = columns === 2 ? 'md:grid-cols-2' : 'md:grid-cols-3'

  const statusBadge = {
    completed: { bg: 'bg-green-100', text: 'text-green-800', label: 'Completed' },
    ongoing: { bg: 'bg-blue-100', text: 'text-blue-800', label: 'Ongoing' },
    upcoming: { bg: 'bg-yellow-100', text: 'text-yellow-800', label: 'Upcoming' },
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
            className="text-4xl md:text-5xl font-bold text-foreground"
          >
            {title}
          </motion.h2>
        </motion.div>

        {/* Gallery Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className={`grid gap-8 ${colsClass}`}
        >
          {items.map((item, i) => {
            const status = statusBadge[item.status]
            return (
              <motion.div
                key={item.id}
                variants={fadeUpVariants}
                custom={i}
                className="group"
              >
                <div className="bg-card rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-all border border-border">
                  {/* Image Container */}
                  <div className="relative h-64 md:h-72 overflow-hidden bg-muted">
                    <Image
                      src={item.image}
                      alt={item.imageAlt}
                      fill
                      className="object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    {/* Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                      <div className="text-white">
                        <p className="text-sm font-semibold opacity-90">Click for details</p>
                      </div>
                    </div>

                    {/* Status Badge */}
                    <div className={`absolute top-4 right-4 px-3 py-1.5 rounded-full text-xs font-semibold ${status.bg} ${status.text}`}>
                      {status.label}
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-6 md:p-8">
                    {/* Category & Location */}
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-xs font-semibold text-secondary uppercase tracking-wide">
                        {item.category}
                      </span>
                      <span className="text-xs text-muted-foreground">{item.location}</span>
                    </div>

                    {/* Title */}
                    <h3 className="text-2xl font-bold text-card-foreground mb-3">{item.title}</h3>

                    {/* Description */}
                    <p className="text-muted-foreground mb-4">{item.description}</p>

                    {/* Amenities */}
                    {item.amenities && item.amenities.length > 0 && (
                      <div className="flex flex-wrap gap-2 mb-6">
                        {item.amenities.map((amenity, j) => (
                          <span
                            key={j}
                            className="text-xs px-3 py-1 bg-muted rounded-full text-muted-foreground"
                          >
                            {amenity}
                          </span>
                        ))}
                      </div>
                    )}

                    {/* Link */}
                    {item.link && (
                      <motion.div
                        whileHover={{ x: 4 }}
                        className="flex items-center"
                      >
                        <Link
                          href={item.link.href}
                          className="flex items-center gap-2 text-primary font-semibold hover:gap-3 transition-all"
                        >
                          {item.link.label}
                          <ArrowRight className="w-4 h-4" />
                        </Link>
                      </motion.div>
                    )}
                  </div>
                </div>
              </motion.div>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}
