'use client'

import { useState } from 'react'
import Link from 'next/link'
import { ArrowRight, Compass, Video } from 'lucide-react'
import {
  COMPANY_GALLERY,
  PROJECT_CATEGORIES,
  type ProjectItem,
} from '@/lib/data/projects'
import { ArchitecturalImage } from './ArchitecturalImage'

interface ProjectPortfolioProps {
  projects: ProjectItem[]
}

export function ProjectPortfolio({ projects }: ProjectPortfolioProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('All Projects')

  const filteredProjects =
    selectedCategory === 'All Projects'
      ? projects
      : projects.filter((project) => project.category === selectedCategory)

  const filteredGallery =
    selectedCategory === 'All Projects'
      ? COMPANY_GALLERY
      : COMPANY_GALLERY.filter((photo) => photo.category === selectedCategory)

  const hasContent = filteredProjects.length > 0 || filteredGallery.length > 0

  return (
    <div className="space-y-10">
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

      {!hasContent ? (
        <div className="bg-card border border-border rounded-lg p-8 md:p-14 text-center max-w-3xl mx-auto">
          <div className="w-12 h-12 rounded-md bg-muted border border-border flex items-center justify-center mx-auto mb-5 text-primary">
            <Compass className="w-6 h-6" aria-hidden="true" />
          </div>
          <h2 className="font-display text-2xl font-semibold text-foreground">
            {selectedCategory} Briefings Available Upon Enquiry
          </h2>
          <p className="text-sm md:text-base text-muted-foreground mt-3 leading-relaxed max-w-xl mx-auto">
            Verified project dossiers for <span className="font-medium text-foreground">{selectedCategory}</span> are being prepared for public release by Utedeco Global management. Investors and partners may request early briefing notes directly.
          </p>
          <div className="mt-7 flex flex-col sm:flex-row items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => setSelectedCategory('All Projects')}
              className="min-h-[44px] inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-md bg-primary text-primary-foreground text-sm font-semibold hover:bg-primary/90 transition-colors"
            >
              View All Active Photography
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
            <Link
              href="/investments"
              className="min-h-[44px] inline-flex items-center justify-center px-6 py-2.5 rounded-md border border-border bg-card text-foreground text-sm font-medium hover:border-primary transition-colors"
            >
              Investor Relations Desk
            </Link>
          </div>
        </div>
      ) : (
        <div className="space-y-10">
          {filteredProjects.length > 0 && (
            <div className="space-y-6">
              {filteredProjects.map((project) => (
                <article
                  key={project.id}
                  className="bg-card border border-border rounded-lg overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch"
                >
                  <div className="lg:col-span-5">
                    <ArchitecturalImage
                      src={project.image?.src}
                      alt={project.image?.alt || project.title}
                      showPlaceholder={!project.image}
                      placeholderTitle={project.title}
                      placeholderSubtitle={`${project.location} · ${project.status}`}
                      containerClassName="h-full min-h-[260px]"
                    />
                  </div>
                  <div className="lg:col-span-7 p-7 md:p-9 flex flex-col justify-between space-y-5">
                    <div className="space-y-3">
                      <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
                        <span className="font-medium text-primary">{project.category}</span>
                        <span aria-hidden="true">&middot;</span>
                        <span>{project.status}</span>
                        {project.partner && (
                          <>
                            <span aria-hidden="true">&middot;</span>
                            <span>Partner: {project.partner}</span>
                          </>
                        )}
                      </div>
                      <h2 className="font-display text-2xl md:text-3xl font-bold text-foreground">
                        {project.title}
                      </h2>
                      <p className="text-xs font-medium text-muted-foreground">
                        {project.location}
                        {project.timeline ? ` · ${project.timeline}` : ''}
                      </p>
                      <p className="text-sm md:text-base text-muted-foreground leading-relaxed">
                        {project.summary}
                      </p>
                      <ul className="space-y-1.5 pt-1 text-sm text-foreground">
                        {project.scope.map((point) => (
                          <li key={point} className="flex items-start gap-2">
                            <span className="text-primary font-bold" aria-hidden="true">&bull;</span>
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="pt-4 border-t border-border flex flex-wrap items-center justify-between gap-4">
                      <p className="text-xs text-muted-foreground">
                        <span className="font-medium text-foreground">Utedeco Global Involvement:</span>{' '}
                        {project.involvement}
                      </p>
                      <Link
                        href="/investments#investor-enquiry"
                        className="min-h-[42px] inline-flex items-center gap-2 px-5 py-2 rounded-md bg-primary text-primary-foreground text-sm font-semibold hover:bg-primary/90 transition-colors whitespace-nowrap shrink-0"
                      >
                        Request Project Dossier
                        <ArrowRight className="w-4 h-4" aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}

          {filteredGallery.length > 0 && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredGallery.map((photo) => (
                <article
                  key={photo.id}
                  className="bg-card border border-border rounded-lg overflow-hidden flex flex-col"
                >
                  <ArchitecturalImage
                    src={photo.src}
                    alt={photo.alt}
                    containerClassName="aspect-[4/3]"
                    className={photo.objectTop ? 'object-cover object-top' : 'object-cover'}
                  />
                  <div className="p-5 flex-1 flex flex-col justify-between space-y-3">
                    <div className="space-y-1.5">
                      <p className="text-xs text-muted-foreground">
                        {photo.category} · {photo.location}
                      </p>
                      <h2 className="font-display text-base font-semibold text-foreground">
                        {photo.title}
                      </h2>
                    </div>
                    <p className="text-xs text-muted-foreground pt-2.5 border-t border-border leading-relaxed">
                      <span className="font-medium text-foreground">Utedeco Global Role:</span> {photo.involvement}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          )}

          <div className="bg-card border border-border rounded-lg p-6 md:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="flex items-start gap-4 max-w-2xl">
              <div className="w-11 h-11 rounded-md bg-muted border border-border flex items-center justify-center text-primary shrink-0 mt-0.5">
                <Video className="w-5 h-5" aria-hidden="true" />
              </div>
              <div className="space-y-1">
                <h2 className="font-display text-lg font-semibold text-foreground">
                  Site Walkthrough Videos &amp; Institutional Project Dossiers
                </h2>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Share project walkthrough videos and formal project specifications anytime—they can be embedded directly into this portfolio alongside these field photographs.
                </p>
              </div>
            </div>
            <Link
              href="/investments"
              className="min-h-[44px] inline-flex items-center gap-2 px-5 py-2.5 rounded-md bg-primary text-primary-foreground text-sm font-semibold hover:bg-primary/90 transition-colors whitespace-nowrap shrink-0"
            >
              Explore Investment Briefs
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      )}
    </div>
  )
}
