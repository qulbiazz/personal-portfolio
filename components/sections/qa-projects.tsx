'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { useScrollAnimation } from '@/hooks/useScrollAnimation'
import { usePortfolioContext } from '@/components/ui/portfolio-context'
import { getQAProjects } from '@/lib/qa-data'
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  ExternalLink,
  FolderGit2,
  ShieldAlert,
  Terminal,
} from 'lucide-react'

export function QAProjects() {
  const { ref, isVisible } = useScrollAnimation()
  const { t, language } = usePortfolioContext()
  const projects = getQAProjects(language)

  return (
    <section
      id="qa-projects"
      ref={ref}
      className="py-24 px-4 sm:px-6 lg:px-8 bg-muted/30 border-t border-border"
    >
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
          transition={{ duration: 0.45 }}
          className="space-y-12"
        >
          {/* Heading */}
          <div className="space-y-3">
            <p className="text-xs text-primary font-mono font-semibold uppercase tracking-widest flex items-center gap-2">
              <span className="inline-block w-5 h-[1.5px] bg-primary" />
              {t.qaSection.eyebrow}
            </p>
            <h2
              className="text-foreground leading-tight"
              style={{
                fontFamily: 'var(--font-instrument-serif)',
                fontSize: 'clamp(2.2rem, 5vw, 3.25rem)',
                fontWeight: 400,
              }}
            >
              {t.qaSection.title}{' '}
              <span className="italic text-primary">{t.qaSection.titleAccent}</span>
            </h2>
            <p className="text-sm sm:text-base text-muted-foreground max-w-2xl leading-relaxed">
              {t.qaSection.subtitle}
            </p>
          </div>

          {/* Featured QA Case Studies */}
          <div className="space-y-6">
            {projects.map((project) => (
              <article
                key={project.slug}
                className="rounded-3xl border border-border bg-card overflow-hidden hover:border-primary/35 transition-colors shadow-xs"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12">
                  {/* Left: Visual / Code / Evidence Preview */}
                  <div className="lg:col-span-5 bg-muted/40 border-b lg:border-b-0 lg:border-r border-border p-5 flex flex-col justify-between gap-4">
                    {project.thumbnail ? (
                      <div className="rounded-xl overflow-hidden border border-border bg-background aspect-video">
                        <img
                          src={project.thumbnail}
                          alt={project.title}
                          className="w-full h-full object-cover object-top"
                        />
                      </div>
                    ) : (
                      <div className="rounded-xl border border-dashed border-amber-500/40 bg-amber-500/[0.04] aspect-video flex flex-col items-center justify-center p-5 text-center gap-2">
                        <Clock className="w-7 h-7 text-amber-600 dark:text-amber-400" />
                        <p className="text-xs font-mono font-semibold text-amber-700 dark:text-amber-300">
                          {t.qaSection.placeholderBadge}
                        </p>
                        <p className="text-[11px] text-muted-foreground leading-relaxed">
                          {language === 'id'
                            ? 'Struktur rencana uji siap pakai. Koleksi Postman & hasil eksekusi aktual ditandai TODO.'
                            : 'Structured test plan ready. Postman collection & actual execution logs marked TODO.'}
                        </p>
                      </div>
                    )}

                    {/* Execution Quick Facts */}
                    <div className="grid grid-cols-2 gap-2">
                      {project.executionResults.summaryStats.slice(0, 4).map((stat) => (
                        <div
                          key={stat.label}
                          className="rounded-xl border border-border bg-background px-3 py-2"
                        >
                          <p className="text-[10px] font-mono uppercase tracking-wider text-muted-foreground truncate">
                            {stat.label}
                          </p>
                          <p className="text-xs font-bold text-foreground mt-0.5 truncate">
                            {stat.value}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Right: Details & Actions */}
                  <div className="lg:col-span-7 p-6 sm:p-7 flex flex-col justify-between gap-5">
                    <div className="space-y-3">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-mono text-[11px] font-bold px-2.5 py-0.5 rounded-md bg-primary/10 text-primary border border-primary/20">
                          {project.order}
                        </span>
                        <span
                          className={`inline-flex items-center gap-1 text-[11px] font-semibold px-2.5 py-0.5 rounded-full border ${
                            project.isPlaceholder
                              ? 'bg-amber-500/10 text-amber-700 dark:text-amber-400 border-amber-500/25'
                              : 'bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border-emerald-500/25'
                          }`}
                        >
                          {project.isPlaceholder ? (
                            <Clock className="w-3 h-3" />
                          ) : (
                            <CheckCircle2 className="w-3 h-3" />
                          )}
                          {project.statusBadge}
                        </span>
                      </div>

                      <h3 className="text-xl sm:text-2xl font-bold text-foreground leading-snug">
                        {project.title}
                      </h3>

                      <p className="text-sm text-muted-foreground leading-relaxed">
                        {project.tagline}
                      </p>

                      {/* Key QA Highlights */}
                      <ul className="space-y-1.5 pt-1 text-xs sm:text-sm text-foreground/90">
                        {project.objectives.slice(0, 3).map((obj, idx) => (
                          <li key={idx} className="flex items-start gap-2 leading-relaxed">
                            {project.bugReports.length > 0 && idx === 2 ? (
                              <ShieldAlert className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                            ) : (
                              <Terminal className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                            )}
                            <span>{obj}</span>
                          </li>
                        ))}
                      </ul>

                      {/* Tools */}
                      <div className="flex flex-wrap gap-1.5 pt-2">
                        {project.tools.map((tool) => (
                          <span
                            key={tool}
                            className="text-[11px] font-mono px-2.5 py-1 rounded-md bg-muted text-muted-foreground border border-border"
                          >
                            {tool}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Footer Actions */}
                    <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-border/60">
                      <Link
                        href={`/projects/${project.slug}`}
                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-foreground text-background text-xs sm:text-sm font-semibold hover:opacity-85 transition-opacity"
                      >
                        <span>{t.qaSection.viewCaseStudy}</span>
                        <ArrowRight className="w-4 h-4" />
                      </Link>

                      {project.repoUrl && (
                        <a
                          href={project.repoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-border bg-background text-foreground text-xs sm:text-sm font-semibold hover:border-primary/40 hover:text-primary transition-colors"
                        >
                          <FolderGit2 className="w-4 h-4" />
                          <span>{t.qaSection.viewRepo}</span>
                          <ExternalLink className="w-3.5 h-3.5 opacity-70" />
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
