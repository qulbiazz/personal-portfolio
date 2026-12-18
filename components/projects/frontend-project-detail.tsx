'use client'

import Link from 'next/link'
import type { FrontendProject } from '@/lib/projects-data'
import {
  ArrowLeft,
  CheckCircle2,
  Code2,
  ExternalLink,
  FolderGit2,
  Globe,
  Image as ImageIcon,
  Lightbulb,
  AlertCircle,
  UserCheck,
} from 'lucide-react'

function SectionHeading({
  number,
  title,
}: {
  number: string
  title: string
}) {
  return (
    <div className="flex items-center gap-3 mb-4">
      <span className="font-mono text-xs font-bold text-primary bg-primary/10 border border-primary/20 px-2.5 py-1 rounded-lg">
        {number}
      </span>
      <h2 className="text-lg sm:text-xl font-bold text-foreground tracking-tight">
        {title}
      </h2>
    </div>
  )
}

export function FrontendProjectDetail({
  project,
  language = 'en',
  siblingProjects = [],
}: {
  project: FrontendProject
  language?: 'en' | 'id'
  siblingProjects?: FrontendProject[]
}) {
  const labels =
    language === 'id'
      ? {
          back: 'Kembali ke Proyek Unggulan',
          repo: 'Buka Repositori GitHub',
          liveDemo: 'Buka Live Demo',
          s1: 'Ringkasan Proyek (Project Overview)',
          s2: 'Rumusan Masalah (Problem Statement)',
          s3: 'Solusi yang Dibangun (Solution)',
          s4: 'Teknologi yang Digunakan (Technology Stack)',
          s5: 'Fitur Utama (Main Features)',
          s6: 'Tangkapan Layar UI (UI Screenshots)',
          s7: 'Kontribusi Pribadi (Personal Contribution)',
          s8: 'Repositori GitHub (GitHub Repository)',
          s9: 'Live Demo',
          repoLabel: 'GitHub Repository',
          demoLabel: 'Status Live Demo',
          otherProjects: 'Proyek Software Engineering Lainnya',
        }
      : {
          back: 'Back to Featured Projects',
          repo: 'View GitHub Repository',
          liveDemo: 'Open Live Demo',
          s1: 'Project Overview',
          s2: 'Problem Statement',
          s3: 'Solution',
          s4: 'Technology Stack',
          s5: 'Main Features',
          s6: 'UI Screenshots',
          s7: 'Personal Contribution',
          s8: 'GitHub Repository',
          s9: 'Live Demo',
          repoLabel: 'GitHub Repository',
          demoLabel: 'Live Demo',
          otherProjects: 'Other Software Engineering Projects',
        }

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-20 space-y-12">
      {/* Header */}
      <div className="space-y-6">
        <Link
          href="/#projects"
          className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-muted-foreground hover:text-primary transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>{labels.back}</span>
        </Link>

        <div className="rounded-3xl border border-border bg-card p-6 sm:p-8 shadow-xs space-y-5">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="font-mono text-xs font-bold uppercase tracking-wider px-2.5 py-1 rounded-lg bg-primary/10 text-primary border border-primary/20">
              {project.order}
            </span>
            <span className="text-xs font-semibold px-3 py-1 rounded-full bg-muted text-foreground border border-border">
              {project.category}
            </span>
            <span className="text-xs font-mono text-muted-foreground">{project.period}</span>
          </div>

          <div className="space-y-2.5">
            <h1
              className="text-3xl sm:text-4xl lg:text-5xl text-foreground leading-tight"
              style={{ fontFamily: 'var(--font-instrument-serif)', fontWeight: 400 }}
            >
              {project.title}
            </h1>
            <p className="text-sm font-semibold text-primary">{project.role}</p>
            <p className="text-sm sm:text-base text-muted-foreground max-w-3xl leading-relaxed">
              {project.tagline}
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 pt-3 border-t border-border/60">
            <div className="flex flex-wrap gap-1.5">
              {project.technologyStack.map((tech) => (
                <span
                  key={tech}
                  className="text-xs font-mono px-2.5 py-1 rounded-md bg-muted/70 text-foreground/90 border border-border"
                >
                  {tech}
                </span>
              ))}
            </div>

            <div className="flex flex-wrap gap-2.5">
              {project.repoUrl && (
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-foreground text-background text-xs sm:text-sm font-semibold hover:opacity-85 transition-opacity"
                >
                  <FolderGit2 className="w-4 h-4" />
                  <span>{labels.repo}</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              )}

              {project.liveDemoUrl && (
                <a
                  href={project.liveDemoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-border bg-background text-foreground text-xs sm:text-sm font-semibold hover:border-primary/40 hover:text-primary transition-colors"
                >
                  <Globe className="w-4 h-4" />
                  <span>{labels.liveDemo}</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* 01. Project Overview */}
      <section>
        <SectionHeading number="01" title={labels.s1} />
        <div className="rounded-2xl border border-border bg-card p-5 sm:p-6 text-sm sm:text-base text-muted-foreground leading-relaxed">
          {project.overview}
        </div>
      </section>

      {/* 02. Problem Statement & 03. Solution */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <section>
          <SectionHeading number="02" title={labels.s2} />
          <div className="rounded-2xl border border-border bg-card p-5 sm:p-6 h-full flex items-start gap-3">
            <AlertCircle className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
            <p className="text-sm text-muted-foreground leading-relaxed">
              {project.problemStatement}
            </p>
          </div>
        </section>

        <section>
          <SectionHeading number="03" title={labels.s3} />
          <div className="rounded-2xl border border-border bg-card p-5 sm:p-6 h-full flex items-start gap-3">
            <Lightbulb className="w-5 h-5 text-primary shrink-0 mt-0.5" />
            <p className="text-sm text-muted-foreground leading-relaxed">
              {project.solution}
            </p>
          </div>
        </section>
      </div>

      {/* 04. Technology Stack */}
      <section>
        <SectionHeading number="04" title={labels.s4} />
        <div className="rounded-2xl border border-border bg-card p-5 sm:p-6">
          <div className="flex flex-wrap gap-2.5">
            {project.technologyStack.map((tech) => (
              <span
                key={tech}
                className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-mono font-medium px-3 py-1.5 rounded-xl bg-muted/60 text-foreground border border-border"
              >
                <Code2 className="w-3.5 h-3.5 text-primary" />
                <span>{tech}</span>
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* 05. Main Features */}
      <section>
        <SectionHeading number="05" title={labels.s5} />
        <div className="rounded-2xl border border-border bg-card p-5 sm:p-6">
          <ul className="space-y-3 text-sm text-foreground/90">
            {project.mainFeatures.map((feature, idx) => (
              <li key={idx} className="flex items-start gap-3 leading-relaxed">
                <CheckCircle2 className="w-4 h-4 text-primary shrink-0 mt-1" />
                <span>{feature}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 06. UI Screenshots */}
      {project.uiScreenshots.length > 0 && (
      <section>
        <SectionHeading number="06" title={labels.s6} />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {project.uiScreenshots.map((shot) => (
            <a
              key={shot.src}
              href={shot.src}
              target="_blank"
              rel="noopener noreferrer"
              className="group rounded-2xl border border-border bg-card overflow-hidden hover:border-primary/40 transition-colors"
            >
              <div className="aspect-video w-full bg-muted overflow-hidden border-b border-border">
                <img
                  src={shot.src}
                  alt={shot.caption}
                  className="w-full h-full object-cover object-top group-hover:scale-[1.02] transition-transform duration-300"
                />
              </div>
              <div className="p-3.5 flex items-start gap-2 text-xs text-muted-foreground leading-relaxed">
                <ImageIcon className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                <span>{shot.caption}</span>
              </div>
            </a>
          ))}
        </div>
      </section>
      )}

      {/* 07. Personal Contribution */}
      <section>
        <SectionHeading number="07" title={labels.s7} />
        <div className="rounded-2xl border border-primary/20 bg-primary/[0.04] p-5 sm:p-6">
          <ul className="space-y-3 text-sm text-foreground/90">
            {project.personalContribution.map((item, idx) => (
              <li key={idx} className="flex items-start gap-3 leading-relaxed">
                <UserCheck className="w-4 h-4 text-primary shrink-0 mt-1" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 08. GitHub Repository & 09. Live Demo */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {project.repoUrl && (
        <section>
          <SectionHeading number="08" title={labels.s8} />
          <a
            href={project.repoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-2xl border border-border bg-card p-5 hover:border-primary/40 transition-colors flex items-center justify-between gap-4 group h-full"
          >
            <div className="flex items-center gap-3.5 min-w-0">
              <div className="w-10 h-10 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center text-primary shrink-0">
                <FolderGit2 className="w-5 h-5" />
              </div>
              <div className="min-w-0">
                <p className="text-xs font-mono uppercase tracking-wider text-muted-foreground">
                  {labels.repoLabel}
                </p>
                <p className="text-sm font-semibold text-foreground truncate group-hover:text-primary transition-colors">
                  {project.repoUrl}
                </p>
              </div>
            </div>
            <ExternalLink className="w-4 h-4 text-muted-foreground group-hover:text-primary shrink-0" />
          </a>
        </section>
        )}

        <section>
          <SectionHeading number="09" title={labels.s9} />
          <div className="rounded-2xl border border-border bg-card p-5 flex items-center gap-3.5 h-full">
            <div className="w-10 h-10 rounded-xl bg-muted border border-border flex items-center justify-center text-muted-foreground shrink-0">
              <Globe className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <p className="text-xs font-mono uppercase tracking-wider text-muted-foreground">
                {labels.demoLabel}
              </p>
              {project.liveDemoUrl ? (
                <a
                  href={project.liveDemoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm font-semibold text-primary hover:underline truncate block"
                >
                  {project.liveDemoUrl}
                </a>
              ) : (
                <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                  {project.liveDemoNote}
                </p>
              )}
            </div>
          </div>
        </section>
      </div>

      {/* Sibling Frontend Projects */}
      {siblingProjects.length > 0 && (
        <section className="pt-6 border-t border-border space-y-4">
          <h3 className="text-sm font-bold uppercase tracking-wider text-muted-foreground">
            {labels.otherProjects}
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {siblingProjects.map((sib) => (
              <Link
                key={sib.slug}
                href={`/projects/${sib.slug}`}
                className="rounded-2xl border border-border bg-card p-4 hover:border-primary/40 transition-colors flex flex-col justify-between gap-2"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[11px] font-bold text-primary">
                    {sib.order}
                  </span>
                  <span className="text-[11px] text-muted-foreground">{sib.period}</span>
                </div>
                <p className="font-bold text-foreground text-sm sm:text-base">{sib.title}</p>
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  )
}
