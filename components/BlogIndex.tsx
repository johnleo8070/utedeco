'use client'

import { useState } from 'react'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { BLOG_CATEGORIES, type BlogArticle } from '@/lib/data/blog'
import { ArchitecturalImage } from './ArchitecturalImage'

interface BlogIndexProps {
  articles: BlogArticle[]
}

export function BlogIndex({ articles }: BlogIndexProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('All Articles')

  const filtered =
    selectedCategory === 'All Articles'
      ? articles
      : articles.filter((article) => article.category === selectedCategory)

  return (
    <div className="space-y-10">
      <div className="flex flex-wrap items-center gap-2 border-b border-border pb-4">
        {BLOG_CATEGORIES.map((category) => (
          <button
            key={category}
            type="button"
            onClick={() => setSelectedCategory(category)}
            className={`min-h-[38px] px-3.5 py-1.5 text-xs md:text-sm font-medium rounded-md border transition-colors whitespace-nowrap shrink-0 ${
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
        <div className="bg-card border border-border rounded-lg p-8 md:p-12 text-center max-w-2xl mx-auto">
          <h2 className="font-display text-xl font-semibold text-foreground">
            New Guides Upcoming in {selectedCategory}
          </h2>
          <p className="text-sm text-muted-foreground mt-2.5 leading-relaxed">
            Our editorial team publishes practical guides as new market briefings are finalized. Browse all published articles or contact our advisory team with a specific question.
          </p>
          <div className="mt-6 flex justify-center gap-3">
            <button
              type="button"
              onClick={() => setSelectedCategory('All Articles')}
              className="min-h-[42px] px-5 py-2 rounded-md bg-primary text-primary-foreground text-sm font-semibold hover:bg-primary/90 transition-colors"
            >
              View All Articles
            </button>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {filtered.map((article) => (
            <article
              key={article.slug}
              className="bg-card border border-border rounded-lg overflow-hidden flex flex-col"
            >
              <Link href={`/blog/${article.slug}`} className="block">
                <ArchitecturalImage
                  src={article.coverImage}
                  alt={article.coverImageAlt}
                  isIllustrative={article.coverIsIllustrative}
                  containerClassName="aspect-[16/10]"
                  className={article.coverObjectTop ? 'object-cover object-top' : 'object-cover'}
                />
              </Link>
              <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                <div className="space-y-2.5">
                  <div className="flex flex-wrap items-center gap-1.5 text-xs text-muted-foreground">
                    <span>{article.category}</span>
                    <span aria-hidden="true">&middot;</span>
                    <span>{article.publishedAt}</span>
                    <span aria-hidden="true">&middot;</span>
                    <span>{article.readTime}</span>
                  </div>
                  <h2 className="font-display text-lg font-semibold text-foreground leading-snug">
                    <Link href={`/blog/${article.slug}`} className="hover:text-primary transition-colors">
                      {article.title}
                    </Link>
                  </h2>
                  <p className="text-sm text-muted-foreground leading-relaxed">{article.excerpt}</p>
                </div>

                <Link
                  href={`/blog/${article.slug}`}
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:underline"
                >
                  Read Article
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  )
}
