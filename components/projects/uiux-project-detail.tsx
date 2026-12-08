'use client'

import Link from 'next/link'
import type { UIUXProject } from '@/lib/projects-data'
import {
  ArrowLeft,
  CheckCircle2,
  Compass,
  ExternalLink,
  Layers,
  Lightbulb,
  Palette,
  Route,
  Sparkles,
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

export function UIUXProjectDetail({
  project,
  language = 'en',
  siblingProjects = [],
}: {
  project: UIUXProject
  language?: 'en' | 'id'
  siblingProjects?: UIUXProject[]
}) {
  const labels =
    language === 'id'
      ? {
          back: 'Kembali ke Proyek Unggulan',
          openImage: 'Buka Mockup Penuh',
          s1: 'Ringkasan Proyek (Project Overview)',
          s2: 'Riset & Design Thinking',
          s3: 'Alur Pengguna (User Flow)',
          s4: 'Wireframe & Arsitektur UI',
          s5: 'Fitur Utama & Deliverables',
          otherProjects: 'Proyek UI/UX Lainnya',
          steps: ['1. Empathize', '2. Define', '3. Ideate', '4. Prototype', '5. Test'],
        }
      : {
          back: 'Back to Featured Projects',
          openImage: 'Open Full Mockup',
          s1: 'Project Overview',
          s2: 'Design Thinking & Research',
          s3: 'User Flow (Step-by-Step)',
          s4: 'Wireframe & UI Architecture',
          s5: 'Key Features & Deliverables',
          otherProjects: 'Other UI/UX Design Projects',
          steps: ['1. Empathize', '2. Define', '3. Ideate', '4. Prototype', '5. Test'],
        }

  const dtSteps = [
    { label: labels.steps[0], text: project.designThinking.empathize },
    { label: labels.steps[1], text: project.designThinking.define },
    { label: labels.steps[2], text: project.designThinking.ideate },
    { label: labels.steps[3], text: project.designThinking.prototype },
    { label: labels.steps[4], text: project.designThinking.test },
  ]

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
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1 rounded-full bg-muted text-foreground border border-border">
              <Palette className="w-3.5 h-3.5 text-primary" />
              {project.category}
            </span>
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
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="text-xs font-mono px-2.5 py-1 rounded-md bg-muted/70 text-foreground/90 border border-border"
                >
                  {tag}
                </span>
              ))}
            </div>

            <a
              href={project.thumbnail}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-foreground text-background text-xs sm:text-sm font-semibold hover:opacity-85 transition-opacity"
            >
              <Sparkles className="w-4 h-4" />
              <span>{labels.openImage}</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </div>

      {/* Mockup Preview */}
      <div className="rounded-3xl border border-border bg-card overflow-hidden shadow-xs">
        <a
          href={project.thumbnail}
          target="_blank"
          rel="noopener noreferrer"
          className="block relative aspect-video w-full bg-muted overflow-hidden group"
        >
          <img
            src={project.thumbnail}
            alt={project.title}
            className="w-full h-full object-cover object-top group-hover:scale-[1.02] transition-transform duration-300"
          />
        </a>
      </div>

      {/* 01. Overview */}
      <section>
        <SectionHeading number="01" title={labels.s1} />
        <div className="rounded-2xl border border-border bg-card p-5 sm:p-6 text-sm sm:text-base text-muted-foreground leading-relaxed">
          {project.description}
        </div>
      </section>

      {/* 02. Design Thinking */}
      <section>
        <SectionHeading number="02" title={labels.s2} />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {dtSteps.map((step) => (
            <div
              key={step.label}
              className="rounded-2xl border border-border bg-card p-5 space-y-2"
            >
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-primary">
                <Lightbulb className="w-4 h-4" />
                <span>{step.label}</span>
              </div>
              <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                {step.text}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 03. User Flow */}
      <section>
        <SectionHeading number="03" title={labels.s3} />
        <div className="rounded-2xl border border-border bg-card p-5 sm:p-6 space-y-3">
          {project.userFlow.map((step, idx) => (
            <div
              key={idx}
              className="flex items-start gap-3 p-3 rounded-xl bg-muted/40 border border-border/70 text-xs sm:text-sm"
            >
              <span className="w-6 h-6 rounded-lg bg-primary/15 text-primary font-mono font-bold flex items-center justify-center shrink-0 text-xs">
                {idx + 1}
              </span>
              <span className="text-foreground/90 leading-relaxed pt-0.5 flex items-center gap-2">
                <Route className="w-3.5 h-3.5 text-primary shrink-0 hidden sm:inline" />
                {step}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* 04. Wireframe & 05. Features */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <section>
          <SectionHeading number="04" title={labels.s4} />
          <div className="rounded-2xl border border-border bg-card p-5 sm:p-6 h-full flex items-start gap-3">
            <Layers className="w-5 h-5 text-primary shrink-0 mt-0.5" />
            <p className="text-sm text-muted-foreground leading-relaxed">
              {project.wireframe}
            </p>
          </div>
        </section>

        <section>
          <SectionHeading number="05" title={labels.s5} />
          <div className="rounded-2xl border border-border bg-card p-5 sm:p-6 h-full">
            <ul className="space-y-2.5 text-sm text-foreground/90">
              {project.features.map((feat, idx) => (
                <li key={idx} className="flex items-start gap-2.5 leading-relaxed">
                  <CheckCircle2 className="w-4 h-4 text-primary shrink-0 mt-1" />
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </div>

      {/* Sibling UI/UX Projects */}
      {siblingProjects.length > 0 && (
        <section className="pt-6 border-t border-border space-y-4">
          <h3 className="text-sm font-bold uppercase tracking-wider text-muted-foreground flex items-center gap-2">
            <Compass className="w-4 h-4 text-primary" />
            <span>{labels.otherProjects}</span>
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {siblingProjects.map((sib) => (
              <Link
                key={sib.slug}
                href={`/projects/${sib.slug}`}
                className="rounded-2xl border border-border bg-card p-4 hover:border-primary/40 transition-colors flex flex-col justify-between gap-2"
              >
                <span className="font-mono text-[11px] font-bold text-primary">
                  {sib.order}
                </span>
                <p className="font-bold text-foreground text-sm sm:text-base">{sib.title}</p>
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  )
}
