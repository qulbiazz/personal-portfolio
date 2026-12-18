'use client'

import Link from 'next/link'
import { useState } from 'react'
import { usePortfolioContext } from '@/components/ui/portfolio-context'
import { getSoftwareProjects } from '@/lib/projects-data'
import { getQAProjects } from '@/lib/qa-data'
import { ChevronDown, ExternalLink, FolderGit2, Globe } from 'lucide-react'

type FilterCategory = 'all' | 'ml' | 'fullstack' | 'qa'

interface ProjectCardItem {
  slug: string
  group: 'ml' | 'fullstack' | 'qa'
  order: string
  categoryLabel: string
  title: string
  tagline: string
  thumbnail?: string
  overview: string
  problemStatement: string
  objectives: string[]
  implementation: string
  technologies: string[]
  features: string[]
  repoUrl?: string
  liveDemoUrl?: string
  liveDemoNote?: string
}

export function FeaturedProjects() {
  const { t, language } = usePortfolioContext()
  const [filter, setFilter] = useState<FilterCategory>('all')
  const [expandedSlug, setExpandedSlug] = useState<string | null>('agelens')

  const softwareItems: ProjectCardItem[] = getSoftwareProjects(language).map((p) => ({
    slug: p.slug,
    group: p.filterGroup,
    order: p.order,
    categoryLabel: p.category,
    title: p.title,
    tagline: p.tagline,
    thumbnail: p.thumbnail,
    overview: p.overview,
    problemStatement: p.problemStatement,
    objectives: p.objectives,
    implementation: p.solution,
    technologies: p.technologyStack,
    features: p.mainFeatures,
    repoUrl: p.repoUrl,
    liveDemoUrl: p.liveDemoUrl,
    liveDemoNote: p.liveDemoNote,
  }))

  const siakadQa = getQAProjects(language).find((p) => p.slug === 'siakad-automated-testing')
  const qaItems: ProjectCardItem[] = siakadQa
    ? [
        {
          slug: siakadQa.slug,
          group: 'qa',
          order: 'PROJECT 05',
          categoryLabel: 'Software Quality Assurance',
          title: siakadQa.title,
          tagline:
            language === 'id'
              ? 'Implementasi pengujian otomatis lintas browser untuk sistem informasi akademik.'
              : 'An automated testing implementation for an academic information system.',
          thumbnail: siakadQa.thumbnail,
          overview: siakadQa.overview,
          problemStatement:
            language === 'id'
              ? 'Verifikasi manual berulang pada ketersediaan halaman portal akademik dan konsistensi tautan navigasi lintas mesin browser memakan waktu dan rentan terlewat.'
              : 'Manual verification of portal availability, DOM rendering, and navigation links across multiple browser engines is repetitive and prone to cross-browser oversights.',
          objectives: siakadQa.objectives,
          implementation:
            language === 'id'
              ? 'Mengembangkan test suite Playwright & TypeScript (tests/siakad.spec.ts) yang dijalankan pada Chromium, Firefox, dan WebKit dengan pencatatan status HTTP, visibilitas body, serta deteksi tautan.'
              : 'Developed a Playwright & TypeScript test suite (tests/siakad.spec.ts) running across Chromium, Firefox, and WebKit to validate HTTP status, body visibility, and semantic link locators.',
          technologies: ['Playwright', 'TypeScript', 'Automated UI Testing', 'Chromium', 'Firefox', 'WebKit'],
          features: siakadQa.testScenarios.map((s) => `${s.id}: ${s.title} (${s.objective})`),
          repoUrl: siakadQa.repoUrl,
          liveDemoNote:
            language === 'id'
              ? 'Test suite dijalankan terhadap portal SIAKAD POLINEMA; laporan & bukti eksekusi tersedia di halaman studi kasus.'
              : 'Test suite targets the SIAKAD POLINEMA portal; execution evidence & bug report are documented in the case study.',
        },
      ]
    : []

  const allItems: ProjectCardItem[] = [...softwareItems, ...qaItems]
  const visibleItems =
    filter === 'all' ? allItems : allItems.filter((item) => item.group === filter)

  const filterTabs: { id: FilterCategory; label: string; count: number }[] = [
    { id: 'all', label: t.projectsSection.filters.all, count: allItems.length },
    {
      id: 'ml',
      label: t.projectsSection.filters.ml,
      count: allItems.filter((i) => i.group === 'ml').length,
    },
    {
      id: 'fullstack',
      label: t.projectsSection.filters.fullstack,
      count: allItems.filter((i) => i.group === 'fullstack').length,
    },
    {
      id: 'qa',
      label: t.projectsSection.filters.qa,
      count: allItems.filter((i) => i.group === 'qa').length,
    },
  ]

  return (
    <section
      id="projects"
      className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 bg-background border-t border-border scroll-mt-20"
    >
      <div className="max-w-5xl mx-auto space-y-10">
        {/* Heading */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-end">
          <div className="lg:col-span-7 space-y-2">
            <p className="text-xs font-mono text-muted-foreground">
              03 / {t.projectsSection.eyebrow}
            </p>
            <h2 className="font-heading text-3xl sm:text-4xl lg:text-[2.75rem] tracking-tight text-foreground">
              {t.projectsSection.title}{' '}
              <span className="italic text-primary">{t.projectsSection.titleAccent}</span>
            </h2>
          </div>
          <p className="lg:col-span-5 text-sm text-muted-foreground leading-relaxed">
            {t.projectsSection.subtitle}
          </p>
        </div>

        {/* Filter Tabs */}
        <div role="group" aria-label="Filter projects by category" className="flex flex-wrap gap-2">
          {filterTabs.map((tab) => {
            const active = filter === tab.id
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setFilter(tab.id)}
                aria-pressed={active}
                className={`inline-flex items-center gap-2 min-h-[44px] px-4 py-2 rounded-md text-xs sm:text-sm font-medium border transition-colors ${
                  active
                    ? 'bg-primary text-primary-foreground border-primary'
                    : 'bg-card text-foreground border-border hover:border-foreground/40'
                }`}
              >
                <span>{tab.label}</span>
                <span
                  className={`font-mono text-xs ${
                    active ? 'text-primary-foreground/85' : 'text-muted-foreground'
                  }`}
                >
                  ({tab.count})
                </span>
              </button>
            )
          })}
        </div>

        {/* Editorial Case-Study Index */}
        <div className="divide-y divide-border border-y border-border">
          {visibleItems.map((project, idx) => {
            const isExpanded = expandedSlug === project.slug
            const indexLabel = String(idx + 1).padStart(2, '0')
            return (
              <article key={project.slug} className="py-8 sm:py-10">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
                  {/* Left Metadata Column */}
                  <div className="lg:col-span-3 space-y-1.5">
                    <p className="font-mono text-xs text-primary font-medium">
                      {indexLabel} · {project.order}
                    </p>
                    <p className="text-xs font-mono text-muted-foreground">
                      {project.categoryLabel}
                    </p>
                  </div>

                  {/* Right Content Column */}
                  <div className="lg:col-span-9 space-y-5">
                    <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                      <div className="space-y-2">
                        <h3 className="font-heading text-2xl sm:text-3xl text-foreground tracking-tight">
                          {project.title}
                        </h3>
                        <p className="text-sm sm:text-base text-muted-foreground leading-relaxed max-w-2xl">
                          {project.tagline}
                        </p>
                      </div>

                      <div className="flex flex-wrap items-center gap-2 shrink-0">
                        {project.repoUrl && (
                          <a
                            href={project.repoUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 min-h-[44px] px-3.5 py-2 rounded-md border border-border bg-card text-foreground text-xs font-medium hover:border-foreground/40 transition-colors"
                          >
                            <FolderGit2 className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>{t.projectsSection.viewRepo}</span>
                            <ExternalLink className="w-3 h-3 text-muted-foreground" aria-hidden="true" />
                          </a>
                        )}
                        {project.liveDemoUrl && (
                          <a
                            href={project.liveDemoUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 min-h-[44px] px-3.5 py-2 rounded-md border border-border bg-card text-foreground text-xs font-medium hover:border-foreground/40 transition-colors"
                          >
                            <Globe className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>{t.projectsSection.liveDemo}</span>
                          </a>
                        )}
                        <Link
                          href={`/projects/${project.slug}`}
                          className="inline-flex items-center min-h-[44px] px-4 py-2 rounded-md bg-primary text-primary-foreground text-xs font-medium hover:opacity-90 transition-opacity"
                        >
                          {t.projectsSection.viewDetails}
                        </Link>
                      </div>
                    </div>

                    {/* Stack */}
                    <div className="flex flex-wrap gap-1.5">
                      {project.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="text-xs font-mono px-2.5 py-1 rounded-sm bg-secondary text-foreground border border-border"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    {/* Expandable Technical Breakdown */}
                    <div>
                      <button
                        type="button"
                        onClick={() => setExpandedSlug(isExpanded ? null : project.slug)}
                        aria-expanded={isExpanded}
                        className="inline-flex items-center gap-2 min-h-[44px] text-xs font-mono font-medium text-primary hover:underline underline-offset-4"
                      >
                        <span>
                          {isExpanded
                            ? language === 'id'
                              ? 'Sembunyikan Detail Arsitektur & Fitur'
                              : 'Hide Architecture & Technical Details'
                            : language === 'id'
                            ? 'Tampilkan Detail Arsitektur & Fitur'
                            : 'Show Architecture & Technical Details'}
                        </span>
                        <ChevronDown
                          aria-hidden="true"
                          className={`w-3.5 h-3.5 transition-transform duration-200 ${
                            isExpanded ? 'rotate-180' : ''
                          }`}
                        />
                      </button>

                      {isExpanded && (
                        <div className="mt-4 pt-5 border-t border-border/70 grid grid-cols-1 md:grid-cols-2 gap-6 text-xs sm:text-sm">
                          <div className="space-y-4">
                            <div>
                              <h4 className="font-mono text-xs font-semibold text-foreground mb-1">
                                {t.projectsSection.overviewLabel}
                              </h4>
                              <p className="text-muted-foreground leading-relaxed">
                                {project.overview}
                              </p>
                            </div>
                            <div>
                              <h4 className="font-mono text-xs font-semibold text-foreground mb-1">
                                {t.projectsSection.problemLabel}
                              </h4>
                              <p className="text-muted-foreground leading-relaxed">
                                {project.problemStatement}
                              </p>
                            </div>
                            <div>
                              <h4 className="font-mono text-xs font-semibold text-foreground mb-1">
                                {t.projectsSection.implementationLabel}
                              </h4>
                              <p className="text-muted-foreground leading-relaxed">
                                {project.implementation}
                              </p>
                            </div>
                          </div>

                          <div className="space-y-4">
                            <div>
                              <h4 className="font-mono text-xs font-semibold text-foreground mb-1">
                                {t.projectsSection.objectivesLabel}
                              </h4>
                              <ul className="space-y-1.5 text-muted-foreground">
                                {project.objectives.map((obj, oIdx) => (
                                  <li key={oIdx} className="flex items-start gap-2">
                                    <span className="text-primary font-mono text-xs mt-0.5">-</span>
                                    <span>{obj}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>
                            <div>
                              <h4 className="font-mono text-xs font-semibold text-foreground mb-1">
                                {t.projectsSection.featuresLabel}
                              </h4>
                              <ul className="space-y-1.5 text-muted-foreground">
                                {project.features.map((feat, fIdx) => (
                                  <li key={fIdx} className="flex items-start gap-2">
                                    <span className="text-primary font-mono text-xs mt-0.5">-</span>
                                    <span>{feat}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>
                            {project.liveDemoNote && (
                              <p className="text-xs font-mono text-muted-foreground bg-secondary/70 border border-border rounded-md px-3 py-2">
                                {project.liveDemoNote}
                              </p>
                            )}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
