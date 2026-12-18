'use client'

import Link from 'next/link'
import { useState } from 'react'
import { motion } from 'framer-motion'
import { useScrollAnimation } from '@/hooks/useScrollAnimation'
import { usePortfolioContext } from '@/components/ui/portfolio-context'
import { getSoftwareProjects } from '@/lib/projects-data'
import { getQAProjects } from '@/lib/qa-data'
import {
  ArrowRight,
  ChevronDown,
  Cpu,
  ExternalLink,
  FolderGit2,
  Globe,
  Layers,
  ShieldCheck,
} from 'lucide-react'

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
  const { ref, isVisible } = useScrollAnimation()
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

  // Include SIAKAD Automated Testing as #5 prioritized project
  const siakadQa = getQAProjects(language).find((p) => p.slug === 'siakad-automated-testing')
  const qaItems: ProjectCardItem[] = siakadQa
    ? [
        {
          slug: siakadQa.slug,
          group: 'qa',
          order: 'PROJECT 05',
          categoryLabel:
            language === 'id' ? 'Software Quality Assurance' : 'Software Quality Assurance',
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
          features: siakadQa.testScenarios.map((s) => `${s.id}: ${s.title} — ${s.objective}`),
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

  const getCategoryIcon = (group: ProjectCardItem['group']) => {
    if (group === 'ml') return <Cpu className="w-3.5 h-3.5 text-primary shrink-0" />
    if (group === 'qa') return <ShieldCheck className="w-3.5 h-3.5 text-primary shrink-0" />
    return <Layers className="w-3.5 h-3.5 text-primary shrink-0" />
  }

  return (
    <section
      id="projects"
      ref={ref}
      className="py-24 px-4 sm:px-6 lg:px-8 bg-secondary/40 border-t border-border scroll-mt-20"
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
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-foreground">
              {t.projectsSection.title}{' '}
              <span className="text-primary">{t.projectsSection.titleAccent}</span>
            </h2>
            <p className="text-sm sm:text-base text-muted-foreground max-w-2xl leading-relaxed">
              {t.projectsSection.subtitle}
            </p>
          </div>

          {/* Filter Tabs */}
          <div className="flex flex-wrap gap-2">
            {filterTabs.map((tab) => {
              const active = filter === tab.id
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setFilter(tab.id)}
                  className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold border transition-colors cursor-pointer ${
                    active
                      ? 'bg-primary text-primary-foreground border-primary'
                      : 'bg-card text-muted-foreground border-border hover:text-foreground hover:border-primary/40'
                  }`}
                >
                  <span>{tab.label}</span>
                  <span
                    className={`px-1.5 py-0.5 rounded-md text-[11px] font-mono ${
                      active ? 'bg-primary-foreground/20 text-primary-foreground' : 'bg-muted text-muted-foreground'
                    }`}
                  >
                    {tab.count}
                  </span>
                </button>
              )
            })}
          </div>

          {/* Structured Engineering Project Cards */}
          <div className="space-y-6">
            {visibleItems.map((project) => {
              const isExpanded = expandedSlug === project.slug
              return (
                <article
                  key={project.slug}
                  className="rounded-2xl bg-card border border-border hover:border-primary/40 transition-colors overflow-hidden shadow-xs"
                >
                  <div className="p-6 sm:p-7 space-y-5">
                    {/* Top Row */}
                    <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                      <div className="space-y-2">
                        <div className="flex flex-wrap items-center gap-2.5">
                          <span className="text-[11px] font-mono font-semibold text-primary">
                            {project.order}
                          </span>
                          <span className="text-border">•</span>
                          <span className="inline-flex items-center gap-1.5 text-xs font-mono font-medium text-muted-foreground">
                            {getCategoryIcon(project.group)}
                            <span>{project.categoryLabel}</span>
                          </span>
                        </div>
                        <h3 className="text-xl sm:text-2xl font-bold text-foreground tracking-tight">
                          {project.title}
                        </h3>
                        <p className="text-sm text-muted-foreground leading-relaxed max-w-3xl">
                          {project.tagline}
                        </p>
                      </div>

                      {/* Action Links */}
                      <div className="flex flex-wrap items-center gap-2 shrink-0">
                        {project.repoUrl && (
                          <a
                            href={project.repoUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-border bg-secondary text-foreground text-xs font-semibold hover:border-primary/50 hover:text-primary transition-colors"
                          >
                            <FolderGit2 className="w-3.5 h-3.5" />
                            <span>{t.projectsSection.viewRepo}</span>
                            <ExternalLink className="w-3 h-3 opacity-60" />
                          </a>
                        )}
                        {project.liveDemoUrl && (
                          <a
                            href={project.liveDemoUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-border bg-secondary text-foreground text-xs font-semibold hover:border-primary/50 hover:text-primary transition-colors"
                          >
                            <Globe className="w-3.5 h-3.5" />
                            <span>{t.projectsSection.liveDemo}</span>
                          </a>
                        )}
                        <Link
                          href={`/projects/${project.slug}`}
                          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-primary text-primary-foreground text-xs font-semibold hover:opacity-90 transition-opacity"
                        >
                          <span>{t.projectsSection.viewDetails}</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </Link>
                      </div>
                    </div>

                    {/* Technologies Used */}
                    <div className="flex flex-wrap gap-1.5">
                      {project.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="text-xs font-mono px-2.5 py-1 rounded-md bg-secondary text-foreground border border-border"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    {/* Toggle Technical Breakdown */}
                    <div className="pt-2 border-t border-border/70">
                      <button
                        type="button"
                        onClick={() => setExpandedSlug(isExpanded ? null : project.slug)}
                        aria-expanded={isExpanded}
                        className="inline-flex items-center gap-2 text-xs font-mono font-semibold text-primary hover:underline cursor-pointer"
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
                          className={`w-3.5 h-3.5 transition-transform ${
                            isExpanded ? 'rotate-180' : ''
                          }`}
                        />
                      </button>

                      {isExpanded && (
                        <div className="mt-5 grid grid-cols-1 md:grid-cols-2 gap-5 text-xs sm:text-sm">
                          <div className="space-y-4">
                            <div>
                              <h4 className="font-mono text-xs uppercase tracking-wider text-primary font-semibold mb-1.5">
                                {t.projectsSection.overviewLabel}
                              </h4>
                              <p className="text-muted-foreground leading-relaxed">
                                {project.overview}
                              </p>
                            </div>
                            <div>
                              <h4 className="font-mono text-xs uppercase tracking-wider text-primary font-semibold mb-1.5">
                                {t.projectsSection.problemLabel}
                              </h4>
                              <p className="text-muted-foreground leading-relaxed">
                                {project.problemStatement}
                              </p>
                            </div>
                            <div>
                              <h4 className="font-mono text-xs uppercase tracking-wider text-primary font-semibold mb-1.5">
                                {t.projectsSection.implementationLabel}
                              </h4>
                              <p className="text-muted-foreground leading-relaxed">
                                {project.implementation}
                              </p>
                            </div>
                          </div>

                          <div className="space-y-4">
                            <div>
                              <h4 className="font-mono text-xs uppercase tracking-wider text-primary font-semibold mb-1.5">
                                {t.projectsSection.objectivesLabel}
                              </h4>
                              <ul className="space-y-1.5 text-muted-foreground">
                                {project.objectives.map((obj, idx) => (
                                  <li key={idx} className="flex items-start gap-2">
                                    <span className="text-primary font-bold mt-0.5">▹</span>
                                    <span>{obj}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>
                            <div>
                              <h4 className="font-mono text-xs uppercase tracking-wider text-primary font-semibold mb-1.5">
                                {t.projectsSection.featuresLabel}
                              </h4>
                              <ul className="space-y-1.5 text-muted-foreground">
                                {project.features.map((feat, idx) => (
                                  <li key={idx} className="flex items-start gap-2">
                                    <span className="text-primary font-bold mt-0.5">•</span>
                                    <span>{feat}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>
                            {project.liveDemoNote && (
                              <p className="text-xs font-mono text-muted-foreground/80 bg-secondary/80 border border-border rounded-lg px-3 py-2">
                                {project.liveDemoNote}
                              </p>
                            )}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </article>
              )
            })}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
