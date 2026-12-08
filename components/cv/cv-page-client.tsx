'use client'

import { useState } from 'react'
import Link from 'next/link'
import {
  ArrowLeft,
  Check,
  Copy,
  Download,
  ExternalLink,
  FileText,
  Globe,
  Layers,
  Mail,
  MapPin,
  Phone,
  Printer,
  ShieldCheck,
  Code2,
} from 'lucide-react'
import { usePortfolioContext } from '@/components/ui/portfolio-context'
import { buildPlainTextCv, getCvData, type CvTrack } from '@/lib/cv-data'

const TRACK_ICONS: Record<CvTrack, React.ReactNode> = {
  combined: <Layers className="w-3.5 h-3.5" />,
  qa: <ShieldCheck className="w-3.5 h-3.5" />,
  frontend: <Code2 className="w-3.5 h-3.5" />,
}

export function CvPageClient() {
  const { language } = usePortfolioContext()
  const [track, setTrack] = useState<CvTrack>('combined')
  const [copiedText, setCopiedText] = useState(false)

  const cv = getCvData(language)
  const isId = language === 'id'

  const filteredProjects = cv.projects.filter(
    (project) =>
      track === 'combined' ||
      project.track === 'both' ||
      project.track === track
  )

  const orderedSkills =
    track === 'combined'
      ? cv.skillGroups
      : [
          ...cv.skillGroups.filter((g) => g.track === track),
          ...cv.skillGroups.filter((g) => g.track !== track),
        ]

  const handleCopyPlainText = async () => {
    const plain = buildPlainTextCv(cv, track)
    await navigator.clipboard.writeText(plain)
    setCopiedText(true)
    setTimeout(() => setCopiedText(false), 2200)
  }

  const handlePrint = () => {
    window.print()
  }

  return (
    <div className="min-h-screen bg-background pt-24 pb-20 px-4 sm:px-6 lg:px-8 print:pt-0 print:pb-0 print:px-0 print:bg-white">
      <div className="max-w-4xl mx-auto">
        {/* Top Interactive Controls (hidden in Print / Save PDF) */}
        <div className="print:hidden mb-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-muted-foreground hover:text-primary transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>{isId ? 'Kembali ke Portofolio' : 'Back to Portfolio'}</span>
            </Link>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={handleCopyPlainText}
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border border-border bg-card text-foreground text-xs sm:text-sm font-semibold hover:border-primary/50 hover:text-primary transition-colors cursor-pointer"
              >
                {copiedText ? (
                  <Check className="w-4 h-4 text-emerald-500" />
                ) : (
                  <Copy className="w-4 h-4" />
                )}
                <span>
                  {copiedText
                    ? isId
                      ? 'Teks CV Tersalin!'
                      : 'CV Text Copied!'
                    : isId
                    ? 'Salin Teks CV (ATS)'
                    : 'Copy ATS Text'}
                </span>
              </button>

              <button
                type="button"
                onClick={handlePrint}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-foreground text-background text-xs sm:text-sm font-semibold hover:opacity-85 transition-opacity cursor-pointer shadow-xs"
              >
                <Printer className="w-4 h-4" />
                <span>{isId ? 'Cetak / Simpan PDF' : 'Print / Save PDF'}</span>
              </button>

              <a
                href={cv.drivePdfUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-border bg-muted/60 text-muted-foreground hover:text-foreground hover:border-primary/40 text-xs sm:text-sm font-medium transition-colors"
                title={
                  isId
                    ? 'Buka salinan PDF di Google Drive'
                    : 'Open PDF copy on Google Drive'
                }
              >
                <Download className="w-3.5 h-3.5" />
                <span>Drive PDF</span>
              </a>
            </div>
          </div>

          {/* Role / Track Filter Pills */}
          <div className="flex flex-wrap items-center justify-between gap-3 p-3.5 rounded-2xl bg-card border border-border">
            <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-muted-foreground">
              <FileText className="w-4 h-4 text-primary shrink-0" />
              <span>
                {isId ? 'Mode Fokus CV:' : 'CV Focus Mode:'}
              </span>
            </div>
            <div className="flex flex-wrap gap-2">
              {(['combined', 'qa', 'frontend'] as CvTrack[]).map((option) => {
                const active = track === option
                return (
                  <button
                    key={option}
                    type="button"
                    onClick={() => setTrack(option)}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold border transition-colors cursor-pointer ${
                      active
                        ? 'bg-primary text-primary-foreground border-primary'
                        : 'bg-muted/60 text-muted-foreground border-border hover:text-foreground hover:border-primary/35'
                    }`}
                  >
                    {TRACK_ICONS[option]}
                    <span>{cv.trackLabels[option]}</span>
                  </button>
                )
              })}
            </div>
          </div>
        </div>

        {/* Printable ATS-Friendly CV Sheet */}
        <article className="cv-print-sheet bg-card border border-border rounded-2xl shadow-sm p-6 sm:p-10 space-y-7">
          {/* Header */}
          <header className="border-b border-border pb-5 space-y-2.5">
            <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1">
              <h1
                className="text-foreground tracking-tight text-2xl sm:text-3xl font-bold"
                style={{ fontFamily: 'var(--font-instrument-serif)' }}
              >
                {cv.name}
              </h1>
              <span className="text-xs font-mono text-muted-foreground print:text-[11px]">
                {isId ? 'Malang, Jawa Timur' : 'Malang, East Java'}
              </span>
            </div>

            <p className="cv-accent-text text-sm sm:text-base font-semibold text-primary">
              {cv.headlines[track]}
            </p>

            <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-muted-foreground pt-1">
              <span className="inline-flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5 shrink-0" />
                {cv.location}
              </span>
              <span className="inline-flex items-center gap-1">
                <Phone className="w-3.5 h-3.5 shrink-0" />
                {cv.phone}
              </span>
              <a
                href={`mailto:${cv.email}`}
                className="inline-flex items-center gap-1 hover:text-primary transition-colors"
              >
                <Mail className="w-3.5 h-3.5 shrink-0" />
                {cv.email}
              </a>
              <a
                href={cv.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 hover:text-primary transition-colors"
              >
                <Globe className="w-3.5 h-3.5 shrink-0" />
                {cv.linkedin}
              </a>
              <a
                href={cv.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 hover:text-primary transition-colors"
              >
                <Code2 className="w-3.5 h-3.5 shrink-0" />
                {cv.github}
              </a>
              <a
                href={cv.portfolioUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 hover:text-primary transition-colors"
              >
                <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                {cv.portfolio}
              </a>
            </div>
          </header>

          {/* Professional Summary */}
          <section className="space-y-2">
            <h2 className="text-xs font-mono font-bold uppercase tracking-widest text-foreground border-b border-border/70 pb-1.5">
              {cv.sectionTitles.summary}
            </h2>
            <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
              {cv.summaries[track]}
            </p>
          </section>

          {/* Technical Skills & Tools */}
          <section className="space-y-2.5 cv-print-avoid-break">
            <h2 className="text-xs font-mono font-bold uppercase tracking-widest text-foreground border-b border-border/70 pb-1.5">
              {cv.sectionTitles.skills}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              {orderedSkills.map((group) => (
                <div
                  key={group.label}
                  className="p-3.5 rounded-xl bg-muted/35 border border-border/80 space-y-1.5 print:bg-transparent print:p-2.5"
                >
                  <h3 className="text-xs font-bold text-foreground">
                    {group.label}
                  </h3>
                  <ul className="space-y-1 text-xs text-muted-foreground">
                    {group.items.map((item) => (
                      <li key={item} className="leading-snug flex gap-1.5">
                        <span className="text-primary cv-accent-text">•</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          {/* Software QA & Engineering Projects */}
          <section className="space-y-3">
            <h2 className="text-xs font-mono font-bold uppercase tracking-widest text-foreground border-b border-border/70 pb-1.5">
              {cv.sectionTitles.qaAndTechProjects}
            </h2>
            <div className="space-y-4">
              {filteredProjects.map((project) => (
                <div
                  key={project.title}
                  className="cv-print-avoid-break space-y-1.5"
                >
                  <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-0.5">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="text-sm font-bold text-foreground">
                        {project.title}
                      </h3>
                      {project.portfolioSlug && (
                        <Link
                          href={`/projects/${project.portfolioSlug}`}
                          className="print:hidden inline-flex items-center gap-1 text-[11px] font-medium text-primary hover:underline"
                        >
                          <span>{isId ? 'Studi Kasus' : 'Case Study'}</span>
                          <ExternalLink className="w-3 h-3" />
                        </Link>
                      )}
                    </div>
                    <span className="text-xs font-mono text-muted-foreground shrink-0">
                      {project.period}
                    </span>
                  </div>

                  <p className="text-xs font-medium cv-accent-text text-primary">
                    {project.role}
                  </p>

                  <ul className="space-y-1 text-xs sm:text-[13px] text-muted-foreground">
                    {project.highlights.map((bullet, idx) => (
                      <li key={idx} className="flex gap-2 items-start leading-relaxed">
                        <span className="mt-1.5 shrink-0 w-1 h-1 rounded-full bg-foreground/60" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>

                  <p className="text-[11px] font-mono text-muted-foreground/90 pt-0.5">
                    <span className="font-semibold text-foreground/80">Tools:</span>{' '}
                    {project.tools.join(' · ')}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Work & Internship Experience */}
          <section className="space-y-3">
            <h2 className="text-xs font-mono font-bold uppercase tracking-widest text-foreground border-b border-border/70 pb-1.5">
              {cv.sectionTitles.experience}
            </h2>
            <div className="space-y-3.5">
              {cv.experiences.map((exp) => (
                <div
                  key={`${exp.company}-${exp.period}`}
                  className="cv-print-avoid-break space-y-1"
                >
                  <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-0.5">
                    <h3 className="text-sm font-bold text-foreground">
                      {exp.title}{' '}
                      <span className="font-semibold cv-accent-text text-primary">
                        | {exp.company}
                      </span>
                    </h3>
                    <span className="text-xs font-mono text-muted-foreground shrink-0">
                      {exp.period}
                    </span>
                  </div>
                  <ul className="space-y-1 text-xs sm:text-[13px] text-muted-foreground">
                    {exp.bullets.map((bullet, idx) => (
                      <li key={idx} className="flex gap-2 items-start leading-relaxed">
                        <span className="mt-1.5 shrink-0 w-1 h-1 rounded-full bg-foreground/60" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          {/* Education */}
          <section className="space-y-3 cv-print-avoid-break">
            <h2 className="text-xs font-mono font-bold uppercase tracking-widest text-foreground border-b border-border/70 pb-1.5">
              {cv.sectionTitles.education}
            </h2>
            <div className="space-y-3">
              {cv.education.map((edu) => (
                <div key={edu.institution} className="space-y-1">
                  <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-0.5">
                    <h3 className="text-sm font-bold text-foreground">
                      {edu.degree} —{' '}
                      <span className="font-semibold cv-accent-text text-primary">
                        {edu.institution}
                      </span>
                    </h3>
                    <span className="text-xs font-mono text-muted-foreground shrink-0">
                      {edu.period}
                    </span>
                  </div>
                  <p className="text-xs font-semibold text-foreground/85">
                    {edu.gpa} · {edu.location}
                  </p>
                  <ul className="space-y-1 text-xs sm:text-[13px] text-muted-foreground">
                    {edu.highlights.map((item, idx) => (
                      <li key={idx} className="flex gap-2 items-start leading-relaxed">
                        <span className="mt-1.5 shrink-0 w-1 h-1 rounded-full bg-foreground/60" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          {/* Organizations & Leadership */}
          <section className="space-y-2.5 cv-print-avoid-break">
            <h2 className="text-xs font-mono font-bold uppercase tracking-widest text-foreground border-b border-border/70 pb-1.5">
              {cv.sectionTitles.organizations}
            </h2>
            <ul className="space-y-1.5 text-xs sm:text-[13px] text-muted-foreground">
              {cv.organizations.map((org) => (
                <li
                  key={`${org.title}-${org.period}`}
                  className="flex gap-2 items-start leading-relaxed"
                >
                  <span className="mt-1.5 shrink-0 w-1 h-1 rounded-full bg-foreground/60" />
                  <span>
                    <strong className="text-foreground">{org.title}</strong> ({org.org},{' '}
                    {org.period}) — {org.detail}
                  </span>
                </li>
              ))}
            </ul>
          </section>
        </article>
      </div>
    </div>
  )
}
