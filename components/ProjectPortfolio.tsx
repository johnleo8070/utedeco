'use client'

import { useState } from 'react'
import Link from 'next/link'
import { ArrowRight, Compass } from 'lucide-react'
import { PROJECT_CATEGORIES, type ProjectItem } from '@/lib/data/projects'
import { ArchitecturalImage } from './ArchitecturalImage'

interface ProjectPortfolioProps {
  projects: ProjectItem[]
}

export function ProjectPortfolio({ projects }: ProjectPortfolioProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('All Projects')

  const filtered =
    selectedCategory === 'All Projects'
      ? projects
      : projects.filter((project) => project.category === selectedCategory)

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center gap-2 border-b border-border pb-4">
        {PROJECT_CATEGORIES.map((category) => (
          <button
            key={category}
            type="button"
            onClick={() => setSelectedCategory(category)}
            className={`min-h-[40px] px-4 py-2 text-xs md:text-sm font-medium rounded-md border transition-colors whitespace-nowrap shrink-0 ${
              selectedCategory === category
                ? 'bg-primary text-primary-foreground border-primary'
                : 'bg-card text-foreground border-border hover:border-primary/50'
            }`}
          >
            {category}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <div className="bg-card border border-border rounded-lg p-8 md:p-14 text-center max-w-3xl mx-auto">
          <div className="w-12 h-12 rounded-md bg-muted border border-border flex items-center justify-center mx-auto mb-5 text-primary">
            <Compass className="w-6 h-6" aria-hidden="true" />
          </div>
          <h2 className="font-display text-2xl font-semibold text-foreground">
            Verified Project Records Awaiting Publication
          </h2>
          <p className="text-sm md:text-base text-muted-foreground mt-3 leading-relaxed max-w-xl mx-auto">
            To maintain strict corporate accuracy, UTEDECO Properties only displays completed or ongoing project case studies accompanied by verified company documentation and site photography. Project dossiers for{' '}
            <span className="font-medium text-foreground">{selectedCategory}</span> will appear here once published by management.
          </p>
          <div className="mt-7 flex flex-col sm:flex-row items-center justify-center gap-3">
            <Link
              href="/contact?service=property-development"
              className="min-h-[44px] inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-md bg-primary text-primary-foreground text-sm font-semibold hover:bg-primary/90 transition-colors"
            >
              Discuss a Development Project
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
            <Link
              href="/services"
              className="min-h-[44px] inline-flex items-center justify-center px-6 py-2.5 rounded-md border border-border bg-card text-foreground text-sm font-medium hover:border-primary transition-colors"
            >
              Explore Our Capabilities
            </Link>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((project) => (
            <article
              key={project.id}
              className="bg-card border border-border rounded-lg overflow-hidden flex flex-col"
            >
              <ArchitecturalImage
                src={project.image?.src}
                alt={project.image?.alt || project.title}
                isIllustrative={project.image?.isIllustrative}
                showPlaceholder={!project.image}
                placeholderTitle={project.title}
                placeholderSubtitle={`${project.location} · ${project.status}`}
              />
              <div className="p-6 space-y-2.5 flex-1">
                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                  <span>{project.category}</span>
                  <span aria-hidden="true">&middot;</span>
                  <span>{project.status}</span>
                </div>
                <h2 className="font-display text-lg font-semibold text-foreground">{project.title}</h2>
                <p className="text-xs text-muted-foreground">{project.location}</p>
                <p className="text-sm text-muted-foreground leading-relaxed">{project.summary}</p>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  )
}
