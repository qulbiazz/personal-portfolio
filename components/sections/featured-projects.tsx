'use client'

import Link from 'next/link'
import { useState } from 'react'
import { motion } from 'framer-motion'
import { useScrollAnimation } from '@/hooks/useScrollAnimation'
import { usePortfolioContext } from '@/components/ui/portfolio-context'
import { getFrontendProjects, getUIUXProjects } from '@/lib/projects-data'
import { getQAProjects } from '@/lib/qa-data'
import {
  ArrowRight,
  Clock,
  Code2,
  ExternalLink,
  FolderGit2,
  Globe,
  Palette,
  ShieldCheck,
} from 'lucide-react'

type FilterCategory = 'all' | 'frontend' | 'qa' | 'uiux'

interface CardItem {
  slug: string
  group: 'frontend' | 'qa' | 'uiux'
  order: string
  categoryLabel: string
  title: string
  description: string
  thumbnail: string
  tags: string[]
  repoUrl?: string
  liveDemoUrl?: string
  isPlaceholder?: boolean
  statusBadge?: string
}

export function FeaturedProjects() {
  const { ref, isVisible } = useScrollAnimation()
  const { t, language } = usePortfolioContext()
  const [filter, setFilter] = useState<FilterCategory>('all')

  const frontendItems: CardItem[] = getFrontendProjects(language).map((p) => ({
    slug: p.slug,
    group: 'frontend',
    order: p.order,
    categoryLabel: t.projectsSection.filters.frontend,
    title: p.title,
    description: p.tagline,
    thumbnail: p.thumbnail,
    tags: p.technologyStack.slice(0, 4),
    repoUrl: p.repoUrl,
    liveDemoUrl: p.liveDemoUrl,
  }))

  const qaItems: CardItem[] = getQAProjects(language).map((p) => ({
    slug: p.slug,
    group: 'qa',
    order: p.order,
    categoryLabel: t.projectsSection.filters.qa,
    title: p.title,
    description: p.tagline,
    thumbnail: p.thumbnail || '/qa-evidence/api-testing-concept.jpg',
    tags: p.tools.slice(0, 4),
    repoUrl: p.repoUrl,
    isPlaceholder: p.isPlaceholder,
    statusBadge: p.statusBadge,
  }))

  const uiuxItems: CardItem[] = getUIUXProjects(language).map((p) => ({
    slug: p.slug,
    group: 'uiux',
    order: p.order,
    categoryLabel: t.projectsSection.filters.uiux,
    title: p.title,
    description: p.tagline,
    thumbnail: p.thumbnail,
    tags: p.tags.slice(0, 4),
  }))

  const allItems: CardItem[] = [...frontendItems, ...qaItems, ...uiuxItems]
  const visibleItems =
    filter === 'all'
      ? allItems
      : allItems.filter((item) => item.group === filter)

  const filterTabs: { id: FilterCategory; label: string; count: number }[] = [
    { id: 'all', label: t.projectsSection.filters.all, count: allItems.length },
    { id: 'frontend', label: t.projectsSection.filters.frontend, count: frontendItems.length },
    { id: 'qa', label: t.projectsSection.filters.qa, count: qaItems.length },
    { id: 'uiux', label: t.projectsSection.filters.uiux, count: uiuxItems.length },
  ]

  return (
    <section
      id="projects"
      ref={ref}
      className="py-24 px-4 sm:px-6 lg:px-8 bg-muted/30 border-t border-border scroll-mt-20"
    >
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
          transition={{ duration: 0.45 }}
          className="space-y-10"
        >
          {/* Heading */}
          <div className="space-y-3">
            <p className="text-xs text-primary font-mono font-semibold uppercase tracking-widest flex items-center gap-2">
              <span className="inline-block w-5 h-[1.5px] bg-primary" />
              {t.projectsSection.eyebrow}
            </p>
            <h2
              className="text-foreground leading-tight"
              style={{
                fontFamily: 'var(--font-instrument-serif)',
                fontSize: 'clamp(2.2rem, 5vw, 3.25rem)',
                fontWeight: 400,
              }}
            >
              {t.projectsSection.title}{' '}
              <span className="italic text-primary">{t.projectsSection.titleAccent}</span>
            </h2>
            <p className="text-sm sm:text-base text-muted-foreground max-w-2xl leading-relaxed">
              {t.projectsSection.subtitle}
            </p>
          </div>

          {/* Interactive Filter System */}
          <div
            role="tablist"
            aria-label="Project categories"
            className="flex flex-wrap gap-2.5"
          >
            {filterTabs.map((tab) => {
              const isSelected = filter === tab.id
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setFilter(tab.id)}
                  className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs sm:text-sm font-semibold !transition-none cursor-pointer border ${
                    isSelected
                      ? 'bg-foreground text-background border-foreground shadow-xs'
                      : 'bg-card text-muted-foreground hover:text-foreground border-border hover:border-primary/40'
                  }`}
                >
                  <span className="!transition-none">{tab.label}</span>
                  <span
                    className={`font-mono text-[11px] px-1.5 py-0.5 rounded-full !transition-none ${
                      isSelected
                        ? 'bg-background/20 text-background'
                        : 'bg-muted text-muted-foreground'
                    }`}
                  >
                    {tab.count}
                  </span>
                </button>
              )
            })}
          </div>

          {/* Consistent Card Grid */}
          <motion.div
            key={`${filter}-${language}`}
            initial={{ opacity: 0.6, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.18 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5"
          >
              {visibleItems.map((item) => (
                <article
                  key={item.slug}
                  className="group rounded-2xl border border-border bg-card overflow-hidden hover:border-primary/40 transition-colors flex flex-col h-full shadow-xs"
                >
                  {/* Fixed aspect-video thumbnail for consistent card height */}
                  <Link
                    href={`/projects/${item.slug}`}
                    className="block relative aspect-video w-full bg-muted overflow-hidden border-b border-border shrink-0"
                  >
                    <img
                      src={item.thumbnail}
                      alt={item.title}
                      className="w-full h-full object-cover object-top group-hover:scale-[1.03] transition-transform duration-300"
                    />
                    <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
                      <span
                        className={`inline-flex items-center gap-1 text-[10px] font-mono font-semibold px-2.5 py-1 rounded-full backdrop-blur-md border ${
                          item.group === 'frontend'
                            ? 'bg-background/90 text-foreground border-border'
                            : item.group === 'qa'
                            ? 'bg-primary/90 text-primary-foreground border-primary'
                            : 'bg-card/90 text-primary border-primary/40'
                        }`}
                      >
                        {item.group === 'frontend' ? (
                          <Code2 className="w-3 h-3" />
                        ) : item.group === 'qa' ? (
                          <ShieldCheck className="w-3 h-3" />
                        ) : (
                          <Palette className="w-3 h-3" />
                        )}
                        <span>{item.categoryLabel}</span>
                      </span>
                    </div>
                  </Link>

                  {/* Card Body */}
                  <div className="p-5 flex flex-col flex-grow justify-between gap-4">
                    <div className="space-y-2.5">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono text-[11px] font-bold text-primary">
                          {item.order}
                        </span>
                        {item.isPlaceholder && (
                          <span className="inline-flex items-center gap-1 text-[10px] font-semibold px-2 py-0.5 rounded-full bg-amber-500/10 text-amber-700 dark:text-amber-400 border border-amber-500/25">
                            <Clock className="w-3 h-3" />
                            {t.projectsSection.todoBadge}
                          </span>
                        )}
                      </div>

                      <Link href={`/projects/${item.slug}`} className="block">
                        <h3 className="text-lg font-bold text-foreground group-hover:text-primary transition-colors leading-snug">
                          {item.title}
                        </h3>
                      </Link>

                      <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed line-clamp-3 min-h-[3.75rem]">
                        {item.description}
                      </p>

                      {/* Consistent tag chips */}
                      <div className="flex flex-wrap gap-1.5 pt-1">
                        {item.tags.map((tag) => (
                          <span
                            key={tag}
                            className="text-[10px] font-mono px-2 py-0.5 rounded-md bg-muted text-muted-foreground border border-border"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Consistent Footer Actions */}
                    <div className="flex items-center justify-between gap-2 pt-3 border-t border-border/60 mt-auto">
                      <Link
                        href={`/projects/${item.slug}`}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary hover:underline"
                      >
                        <span>{t.projectsSection.viewDetails}</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>

                      <div className="flex items-center gap-3">
                        {item.liveDemoUrl && (
                          <a
                            href={item.liveDemoUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-xs font-medium text-muted-foreground hover:text-primary transition-colors"
                          >
                            <Globe className="w-3.5 h-3.5" />
                            <span>{t.projectsSection.liveDemo}</span>
                          </a>
                        )}
                        {item.repoUrl && (
                          <a
                            href={item.repoUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-xs font-medium text-muted-foreground hover:text-primary transition-colors"
                          >
                            <FolderGit2 className="w-3.5 h-3.5" />
                            <span>{t.projectsSection.viewRepo}</span>
                            <ExternalLink className="w-3 h-3 opacity-60" />
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                </article>
              ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
