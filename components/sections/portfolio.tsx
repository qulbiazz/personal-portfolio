'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { useEffect, useState } from 'react'
import { useScrollAnimation } from '@/hooks/useScrollAnimation'
import { usePortfolioContext } from '@/components/ui/portfolio-context'
import { getDevProjects, type DevProject } from '@/lib/qa-data'
import {
  Code2,
  ExternalLink,
  FolderGit2,
  Layers,
  ShieldCheck,
  Workflow,
  X,
  ArrowUpRight,
} from 'lucide-react'

export function Portfolio() {
  const { ref, isVisible } = useScrollAnimation()
  const { t, language } = usePortfolioContext()
  const projects = getDevProjects(language)
  const [activeProject, setActiveProject] = useState<DevProject | null>(null)

  useEffect(() => {
    if (!activeProject) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveProject(null)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [activeProject])

  return (
    <section
      id="dev-projects"
      ref={ref}
      className="py-24 px-4 sm:px-6 lg:px-8 bg-background border-t border-border"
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
            <p className="text-xs text-muted-foreground font-mono font-medium uppercase tracking-widest flex items-center gap-2">
              <span className="inline-block w-5 h-[1.5px] bg-primary" />
              {t.devSection.eyebrow}
            </p>
            <h2
              className="text-foreground leading-tight"
              style={{
                fontFamily: 'var(--font-instrument-serif)',
                fontSize: 'clamp(2.2rem, 5vw, 3.25rem)',
                fontWeight: 400,
              }}
            >
              {t.devSection.title}{' '}
              <span className="italic text-primary">{t.devSection.titleAccent}</span>
            </h2>
            <p className="text-sm sm:text-base text-muted-foreground max-w-2xl leading-relaxed">
              {t.devSection.subtitle}
            </p>
          </div>

          {/* 3 Development Projects Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {projects.map((project) => (
              <article
                key={project.id}
                onClick={() => setActiveProject(project)}
                className="group rounded-2xl border border-border bg-card p-5 hover:border-primary/40 transition-colors cursor-pointer flex flex-col justify-between gap-4 shadow-xs"
              >
                <div className="space-y-4">
                  {project.image ? (
                    <div className="w-full h-40 rounded-xl overflow-hidden border border-border bg-muted">
                      <img
                        src={project.image}
                        alt={project.title}
                        className="w-full h-full object-cover object-top group-hover:scale-[1.03] transition-transform duration-300"
                      />
                    </div>
                  ) : (
                    <div className="w-full h-40 rounded-xl border border-border bg-muted/60 p-4 flex flex-col justify-between">
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-[11px] font-bold text-primary bg-primary/10 border border-primary/20 px-2 py-0.5 rounded">
                          ML + API + UI
                        </span>
                        <Code2 className="w-5 h-5 text-muted-foreground" />
                      </div>
                      <div className="space-y-1">
                        <p className="font-mono text-xs text-foreground font-semibold">
                          Next.js → Laravel → FastAPI
                        </p>
                        <p className="text-[11px] text-muted-foreground">
                          BSIF + LPQ + PCA + SVR Age Estimation
                        </p>
                      </div>
                    </div>
                  )}

                  <div className="space-y-2">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className="text-[10px] font-mono font-semibold text-primary uppercase tracking-wider px-2 py-0.5 rounded-full bg-primary/10 border border-primary/20">
                        {project.category}
                      </span>
                      <span className="text-[10px] font-mono text-muted-foreground">
                        {project.period}
                      </span>
                    </div>

                    <h3 className="text-lg font-bold text-foreground group-hover:text-primary transition-colors">
                      {project.title}
                    </h3>

                    <p className="text-xs font-medium text-muted-foreground">{project.role}</p>

                    <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed line-clamp-3">
                      {project.summary}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-1.5">
                    {project.techStack.slice(0, 5).map((tech) => (
                      <span
                        key={tech}
                        className="text-[10px] font-mono px-2 py-0.5 rounded-md bg-muted text-muted-foreground border border-border"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex items-center justify-between pt-3 border-t border-border/60">
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation()
                      setActiveProject(project)
                    }}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-primary hover:underline cursor-pointer"
                  >
                    <span>{t.devSection.viewDetails}</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>

                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="inline-flex items-center gap-1 text-xs font-medium text-muted-foreground hover:text-primary transition-colors"
                  >
                    <FolderGit2 className="w-3.5 h-3.5" />
                    <span>GitHub</span>
                  </a>
                </div>
              </article>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Development Project Detail Modal */}
      <AnimatePresence>
        {activeProject && (
          <div className="fixed inset-0 z-[1000] flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setActiveProject(null)}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm cursor-pointer"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.2 }}
              role="dialog"
              aria-modal="true"
              aria-labelledby="dev-modal-title"
              className="relative bg-card border border-border rounded-2xl max-w-2xl w-full max-h-[88vh] overflow-y-auto shadow-2xl z-10 p-6 sm:p-7 space-y-6"
            >
              <button
                type="button"
                onClick={() => setActiveProject(null)}
                aria-label={t.devSection.close}
                className="absolute top-4 right-4 w-8 h-8 flex items-center justify-center rounded-full bg-muted border border-border text-muted-foreground hover:text-foreground transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>

              {activeProject.image && (
                <div className="w-full h-56 rounded-xl overflow-hidden border border-border bg-muted">
                  <img
                    src={activeProject.image}
                    alt={activeProject.title}
                    className="w-full h-full object-cover object-top"
                  />
                </div>
              )}

              <div className="space-y-2 pr-8">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-[11px] font-mono font-semibold px-2.5 py-0.5 rounded-full bg-primary/10 text-primary border border-primary/20">
                    {activeProject.category}
                  </span>
                  <span className="text-xs font-mono text-muted-foreground">
                    {activeProject.period}
                  </span>
                </div>
                <h3 id="dev-modal-title" className="text-2xl font-bold text-foreground">
                  {activeProject.title}
                </h3>
                <p className="text-xs font-semibold text-primary">{activeProject.role}</p>
                <p className="text-sm text-muted-foreground leading-relaxed pt-1">
                  {activeProject.summary}
                </p>
              </div>

              <div className="space-y-2.5 p-4 rounded-xl bg-muted/40 border border-border">
                <h4 className="text-xs font-bold uppercase tracking-wider text-foreground flex items-center gap-2">
                  <Layers className="w-4 h-4 text-primary" />
                  {t.devSection.modalArchitecture}
                </h4>
                <ul className="space-y-1.5 text-xs sm:text-sm text-muted-foreground leading-relaxed">
                  {activeProject.architecture.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-primary shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="space-y-2.5 p-4 rounded-xl bg-muted/40 border border-border">
                <h4 className="text-xs font-bold uppercase tracking-wider text-foreground flex items-center gap-2">
                  <Workflow className="w-4 h-4 text-primary" />
                  {t.devSection.modalWorkflow}
                </h4>
                <ol className="list-decimal list-inside space-y-1.5 text-xs sm:text-sm text-muted-foreground leading-relaxed">
                  {activeProject.workflow.map((step, idx) => (
                    <li key={idx}>{step}</li>
                  ))}
                </ol>
              </div>

              <div className="space-y-2 p-4 rounded-xl bg-primary/[0.05] border border-primary/20">
                <h4 className="text-xs font-bold uppercase tracking-wider text-primary flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4" />
                  {t.devSection.modalQaRelevance}
                </h4>
                <p className="text-xs sm:text-sm text-foreground/90 leading-relaxed">
                  {activeProject.qaRelevance}
                </p>
              </div>

              <div className="space-y-2">
                <h4 className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                  {t.devSection.modalTechStack}
                </h4>
                <div className="flex flex-wrap gap-1.5">
                  {activeProject.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="text-xs font-mono px-2.5 py-1 rounded-md bg-muted text-foreground border border-border"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap gap-3 pt-2 border-t border-border">
                <a
                  href={activeProject.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-grow inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-foreground text-background text-sm font-semibold hover:opacity-85 transition-opacity"
                >
                  <FolderGit2 className="w-4 h-4" />
                  <span>{t.devSection.viewRepo}</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
                <button
                  type="button"
                  onClick={() => setActiveProject(null)}
                  className="px-5 py-2.5 rounded-xl border border-border text-sm font-semibold text-muted-foreground hover:text-foreground transition-colors cursor-pointer"
                >
                  {t.devSection.close}
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  )
}
