'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { smoothScrollToId } from '@/lib/scroll-utils'
import { usePortfolioContext } from '@/components/ui/portfolio-context'
import { ArrowRight, Download, ExternalLink, Terminal, Code2, Cpu, Database } from 'lucide-react'

export function Hero() {
  const { t } = usePortfolioContext()

  return (
    <section
      id="hero"
      className="min-h-screen relative flex flex-col justify-center pt-24 pb-16 px-4 sm:px-6 lg:px-8 bg-background overflow-hidden"
    >
      {/* Subtle developer grid background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none select-none">
        <div
          className="absolute inset-0 opacity-[0.5]"
          style={{
            backgroundImage: 'radial-gradient(var(--grid-color) 1px, transparent 0)',
            backgroundSize: '28px 28px',
          }}
        />
        <div className="absolute -top-40 right-0 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
      </div>

      <div className="w-full max-w-6xl mx-auto relative z-10 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left — Core Identity & Value Proposition */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: 'easeOut' }}
            className="lg:col-span-7 flex flex-col text-left"
          >
            {/* Software Engineer Label */}
            <div className="inline-flex items-center gap-2 self-start px-3 py-1.5 rounded-full bg-primary/10 border border-primary/25 text-primary text-xs font-mono font-semibold uppercase tracking-wider mb-5">
              <Terminal className="w-3.5 h-3.5" />
              <span>{t.hero.eyebrow}</span>
            </div>

            {/* Name & Tagline */}
            <p className="text-base sm:text-lg font-semibold text-foreground mb-1">
              {t.hero.name}
            </p>
            <p className="text-xs sm:text-sm font-mono text-primary mb-4">
              {t.hero.tagline}
            </p>

            {/* Main Heading */}
            <h1 className="text-3xl sm:text-5xl lg:text-[3.25rem] font-bold tracking-tight text-foreground leading-[1.12] mb-5">
              {t.hero.heading}
            </h1>

            {/* Supporting Description */}
            <p className="text-sm sm:text-base text-muted-foreground leading-relaxed mb-4 max-w-2xl">
              {t.hero.description}
            </p>

            {/* Short Introduction */}
            <p className="text-xs sm:text-sm text-muted-foreground/90 leading-relaxed mb-8 max-w-2xl border-l-2 border-primary/60 pl-4">
              {t.hero.intro}
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap gap-3 items-center mb-7">
              <button
                type="button"
                onClick={() => smoothScrollToId('projects')}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-primary text-primary-foreground font-semibold rounded-xl hover:opacity-90 transition-opacity cursor-pointer text-sm shadow-xs"
              >
                <span>{t.hero.viewProjectsCta}</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <Link
                href={t.hero.cvLink}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 border border-border bg-card text-foreground font-semibold rounded-xl hover:border-primary/50 hover:text-primary transition-colors text-sm shadow-xs"
              >
                <Download className="w-4 h-4" />
                <span>{t.hero.downloadCvCta}</span>
              </Link>
            </div>

            {/* GitHub & LinkedIn */}
            <div className="flex flex-wrap items-center gap-5 text-xs sm:text-sm text-muted-foreground">
              <a
                href={t.hero.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 hover:text-primary transition-colors font-medium"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path
                    fillRule="evenodd"
                    clipRule="evenodd"
                    d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
                  />
                </svg>
                <span>GitHub</span>
                <ExternalLink className="w-3 h-3 opacity-60" />
              </a>

              <a
                href={t.hero.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 hover:text-primary transition-colors font-medium"
              >
                <svg
                  className="w-4 h-4"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                  <rect width="4" height="12" x="2" y="9" />
                  <circle cx="4" cy="4" r="2" />
                </svg>
                <span>LinkedIn</span>
                <ExternalLink className="w-3 h-3 opacity-60" />
              </a>
            </div>
          </motion.div>

          {/* Right — Developer Terminal & Architecture Visual */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1, ease: 'easeOut' }}
            className="lg:col-span-5"
          >
            <div className="rounded-2xl border border-border bg-card shadow-xl overflow-hidden">
              {/* Terminal Top Bar */}
              <div className="flex items-center justify-between px-4 py-3 bg-secondary border-b border-border">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-red-500/80" />
                  <span className="w-2.5 h-2.5 rounded-full bg-amber-500/80" />
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
                  <span className="ml-2 text-xs font-mono text-muted-foreground">
                    qulbi@polinema:~/architecture
                  </span>
                </div>
                <span className="text-[11px] font-mono text-primary">TS / PY / PHP</span>
              </div>

              {/* Code Snippet */}
              <div className="p-5 font-mono text-xs sm:text-[13px] leading-relaxed overflow-x-auto bg-card">
                <pre className="text-foreground">
                  <code>
                    <span className="text-muted-foreground">{'// Software Engineering Profile'}</span>
                    {'\n'}
                    <span className="text-primary">const</span> engineer = {'{'}
                    {'\n'}
                    {'  '}name:{' '}
                    <span className="text-emerald-400">&quot;Qulbi Khutsi Azzumi&quot;</span>,
                    {'\n'}
                    {'  '}role:{' '}
                    <span className="text-emerald-400">&quot;Software Engineer&quot;</span>,
                    {'\n'}
                    {'  '}focus: [
                    {'\n'}
                    {'    '}<span className="text-cyan-400">&quot;Full-Stack Web &amp; Mobile&quot;</span>,
                    {'\n'}
                    {'    '}<span className="text-cyan-400">&quot;Backend &amp; REST APIs&quot;</span>,
                    {'\n'}
                    {'    '}<span className="text-cyan-400">&quot;Machine Learning&quot;</span>,
                    {'\n'}
                    {'    '}<span className="text-cyan-400">&quot;Software Quality Assurance&quot;</span>,
                    {'\n'}
                    {'  '}],
                    {'\n'}
                    {'  '}databases: [<span className="text-amber-300">&quot;MySQL&quot;</span>,{' '}
                    <span className="text-amber-300">&quot;PostgreSQL&quot;</span>],
                    {'\n'}
                    {'}'};
                  </code>
                </pre>
              </div>

              {/* Architecture Layer Strip */}
              <div className="grid grid-cols-3 border-t border-border bg-secondary/70 divide-x divide-border">
                <div className="p-3 flex items-center gap-2">
                  <Code2 className="w-4 h-4 text-primary shrink-0" />
                  <div className="min-w-0">
                    <p className="text-[11px] font-mono text-muted-foreground">Frontend</p>
                    <p className="text-xs font-semibold text-foreground truncate">Next.js / Flutter</p>
                  </div>
                </div>
                <div className="p-3 flex items-center gap-2">
                  <Database className="w-4 h-4 text-primary shrink-0" />
                  <div className="min-w-0">
                    <p className="text-[11px] font-mono text-muted-foreground">Backend</p>
                    <p className="text-xs font-semibold text-foreground truncate">Laravel / FastAPI</p>
                  </div>
                </div>
                <div className="p-3 flex items-center gap-2">
                  <Cpu className="w-4 h-4 text-primary shrink-0" />
                  <div className="min-w-0">
                    <p className="text-[11px] font-mono text-muted-foreground">ML &amp; QA</p>
                    <p className="text-xs font-semibold text-foreground truncate">OpenCV / Playwright</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
