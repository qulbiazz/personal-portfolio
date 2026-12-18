'use client'

import Link from 'next/link'
import { smoothScrollToId } from '@/lib/scroll-utils'
import { usePortfolioContext } from '@/components/ui/portfolio-context'
import { Download, ExternalLink } from 'lucide-react'

export function Hero() {
  const { t, language } = usePortfolioContext()

  const dossierRows = [
    {
      label: language === 'id' ? 'Institusi' : 'Institution',
      value: 'Politeknik Negeri Malang (Informatics Engineering)',
    },
    {
      label: 'Frontend',
      value: 'Next.js, React, Tailwind CSS, Flutter',
    },
    {
      label: 'Backend',
      value: 'Laravel, Node.js, FastAPI',
    },
    {
      label: language === 'id' ? 'Data & ML' : 'Data & ML',
      value: 'MySQL, PostgreSQL, Python, OpenCV',
    },
    {
      label: language === 'id' ? 'Pengujian' : 'Quality',
      value: 'Playwright, TypeScript, PHPUnit',
    },
  ]

  return (
    <section
      id="hero"
      className="pt-28 pb-16 sm:pt-32 sm:pb-24 px-4 sm:px-6 lg:px-8 bg-background"
    >
      <div className="max-w-5xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left: Editorial Identity & Headline */}
          <div className="lg:col-span-7 flex flex-col text-left">
            <p className="text-xs sm:text-sm font-mono text-muted-foreground mb-4">
              {t.hero.name} · {t.hero.eyebrow}
            </p>

            <h1 className="font-heading text-4xl sm:text-5xl lg:text-[3.75rem] text-foreground leading-[1.06] tracking-tight mb-5">
              {t.hero.heading}
            </h1>

            <p className="text-base sm:text-lg text-muted-foreground leading-relaxed mb-4 max-w-xl">
              {t.hero.description}
            </p>

            <p className="text-sm text-muted-foreground leading-relaxed mb-8 max-w-xl border-l-2 border-primary pl-4">
              {t.hero.intro}
            </p>

            {/* Primary & Secondary Actions */}
            <div className="flex flex-wrap gap-3 items-center mb-7">
              <button
                type="button"
                onClick={() => smoothScrollToId('projects')}
                className="inline-flex items-center justify-center min-h-[44px] px-6 py-2.5 bg-primary text-primary-foreground font-medium rounded-md hover:opacity-90 transition-opacity text-sm"
              >
                {t.hero.viewProjectsCta}
              </button>

              <Link
                href={t.hero.cvLink}
                className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 border border-foreground/25 bg-card text-foreground font-medium rounded-md hover:border-foreground/50 transition-colors text-sm"
              >
                <Download className="w-4 h-4" aria-hidden="true" />
                <span>{t.hero.downloadCvCta}</span>
              </Link>
            </div>

            {/* External Profiles */}
            <div className="flex flex-wrap items-center gap-6 text-sm text-muted-foreground">
              <a
                href={t.hero.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 min-h-[44px] hover:text-foreground underline underline-offset-4 decoration-border hover:decoration-foreground transition-colors"
              >
                <span>GitHub</span>
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>

              <a
                href={t.hero.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 min-h-[44px] hover:text-foreground underline underline-offset-4 decoration-border hover:decoration-foreground transition-colors"
              >
                <span>LinkedIn</span>
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Right: Editorial Technical Dossier */}
          <aside
            aria-label={language === 'id' ? 'Ringkasan Profil Teknis' : 'Technical Profile Summary'}
            className="lg:col-span-5 border-t-2 border-foreground pt-5"
          >
            <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 sm:gap-4 mb-4">
              <h2 className="font-mono text-xs font-semibold text-foreground shrink-0">
                {language === 'id' ? 'Ringkasan Teknis' : 'Engineering Dossier'}
              </h2>
              <span className="font-mono text-xs text-primary sm:text-right">
                {t.hero.tagline}
              </span>
            </div>

            <dl className="divide-y divide-border border-y border-border">
              {dossierRows.map((row) => (
                <div
                  key={row.label}
                  className="py-3 grid grid-cols-3 gap-3 items-baseline text-xs sm:text-sm"
                >
                  <dt className="font-mono text-muted-foreground">{row.label}</dt>
                  <dd className="col-span-2 text-foreground font-medium leading-snug">
                    {row.value}
                  </dd>
                </div>
              ))}
            </dl>
          </aside>
        </div>
      </div>
    </section>
  )
}
