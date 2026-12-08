'use client'

import { motion } from 'framer-motion'
import { useState } from 'react'
import Image from 'next/image'
import { smoothScrollToId } from '@/lib/scroll-utils'
import { usePortfolioContext } from '@/components/ui/portfolio-context'
import { ArrowDown, Check, Copy, Mail, Code2, ShieldCheck, ExternalLink } from 'lucide-react'

export function Hero() {
  const { t, language } = usePortfolioContext()
  const [copiedEmail, setCopiedEmail] = useState(false)

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(t.hero.email)
    setCopiedEmail(true)
    setTimeout(() => setCopiedEmail(false), 2000)
  }

  return (
    <section
      id="hero"
      className="min-h-screen relative flex flex-col justify-between pt-24 pb-10 px-4 sm:px-6 lg:px-8 bg-background overflow-hidden"
    >
      {/* Subtle engineering grid background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none select-none">
        <div
          className="absolute inset-0 opacity-[0.45]"
          style={{
            backgroundImage: 'radial-gradient(var(--grid-color) 1px, transparent 0)',
            backgroundSize: '28px 28px',
          }}
        />
      </div>

      {/* Main Content */}
      <div className="flex-grow flex items-center justify-center w-full max-w-5xl mx-auto relative z-10 py-6">
        <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left — Text Content */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
            className="lg:col-span-7 flex flex-col text-left order-2 lg:order-1"
          >
            {/* Eyebrow */}
            <div className="flex items-center gap-2.5 mb-4">
              <span className="inline-block w-6 h-[2px] bg-primary rounded-full" />
              <span className="text-[11px] sm:text-xs font-mono font-semibold text-primary uppercase tracking-widest">
                {t.hero.eyebrow}
              </span>
            </div>

            {/* Name */}
            <h1
              className="leading-[1.06] tracking-tight mb-3 text-foreground"
              style={{
                fontFamily: 'var(--font-instrument-serif)',
                fontSize: 'clamp(2.5rem, 6.2vw, 4.5rem)',
                fontWeight: 400,
              }}
            >
              {t.hero.name}
            </h1>

            {/* Primary Dual-Role Title & Subtitle */}
            <div className="space-y-1.5 mb-5">
              <p className="text-lg sm:text-xl font-bold text-foreground flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 text-primary">
                  <Code2 className="w-5 h-5 shrink-0" />
                  <ShieldCheck className="w-5 h-5 shrink-0" />
                </span>
                <span>{t.hero.title}</span>
              </p>
              <p className="text-xs sm:text-sm font-mono text-muted-foreground">
                {t.hero.subtitle}
              </p>
            </div>

            {/* Professional Statement */}
            <p className="text-sm sm:text-base text-muted-foreground leading-relaxed mb-6 max-w-xl border-l-2 border-primary/60 pl-4 italic">
              &ldquo;{t.hero.statement}&rdquo;
            </p>

            {/* Factual Highlights Row */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-7 py-4 border-y border-border">
              {t.hero.highlights.map((item) => (
                <div key={item.label}>
                  <p className="text-[11px] font-mono uppercase tracking-wider text-muted-foreground">
                    {item.label}
                  </p>
                  <p className="text-xs sm:text-sm font-semibold text-foreground mt-0.5">
                    {item.value}
                  </p>
                </div>
              ))}
            </div>

            {/* Primary & Secondary CTAs */}
            <div className="flex flex-wrap gap-3 items-center mb-7">
              <button
                type="button"
                onClick={() => smoothScrollToId('projects')}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-foreground text-background font-semibold rounded-xl hover:opacity-85 transition-opacity cursor-pointer text-sm shadow-xs"
              >
                <span>{t.hero.exploreCta}</span>
                <ArrowDown className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={() => smoothScrollToId('contact')}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 border border-border bg-card text-foreground font-semibold rounded-xl hover:border-primary/50 hover:text-primary transition-colors cursor-pointer text-sm shadow-xs"
              >
                <Mail className="w-4 h-4" />
                <span>{t.nav.cta}</span>
              </button>
            </div>

            {/* GitHub, LinkedIn, and Email Links */}
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2.5 text-xs sm:text-sm text-muted-foreground">
              <a
                href={t.hero.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-primary transition-colors font-medium"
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
                className="inline-flex items-center gap-1.5 hover:text-primary transition-colors font-medium"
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

              <div className="inline-flex items-center gap-1.5">
                <a
                  href={`mailto:${t.hero.email}`}
                  className="inline-flex items-center gap-1.5 hover:text-primary transition-colors font-medium"
                >
                  <Mail className="w-4 h-4" />
                  <span>{t.hero.email}</span>
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label={language === 'en' ? 'Copy email address' : 'Salin alamat email'}
                  title={copiedEmail ? 'Copied!' : 'Copy email'}
                  className="p-1 rounded-md hover:bg-muted text-muted-foreground hover:text-primary transition-colors cursor-pointer"
                >
                  {copiedEmail ? (
                    <Check className="w-3.5 h-3.5 text-emerald-500" />
                  ) : (
                    <Copy className="w-3.5 h-3.5" />
                  )}
                </button>
              </div>
            </div>
          </motion.div>

          {/* Right — Portrait */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1, ease: 'easeOut' }}
            className="lg:col-span-5 flex justify-center lg:justify-end order-1 lg:order-2"
          >
            <div className="relative">
              <div className="absolute -inset-3 rounded-[2rem] border border-border/70 pointer-events-none" />
              <div className="relative w-[250px] sm:w-[290px] md:w-[320px] h-[310px] sm:h-[360px] md:h-[400px] rounded-[1.5rem] overflow-hidden border border-border bg-muted shadow-lg">
                <Image
                  src="/profile.png"
                  alt="Qulbi Khutsi Azzumi"
                  fill
                  className="object-cover object-top"
                  priority
                />
                <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/45 to-transparent" />
                <div className="absolute bottom-3.5 left-3.5 right-3.5 bg-background/92 backdrop-blur-sm rounded-xl px-3.5 py-2.5 border border-border shadow-md">
                  <p className="text-[10px] font-mono text-primary font-semibold uppercase tracking-wider">
                    {t.hero.badgeLabel}
                  </p>
                  <p className="text-xs sm:text-sm font-bold text-foreground mt-0.5">
                    {t.hero.badgeValue}
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="w-full flex justify-center pt-4 z-10">
        <button
          type="button"
          onClick={() => smoothScrollToId('about')}
          className="flex flex-col items-center gap-1 text-muted-foreground hover:text-foreground transition-colors cursor-pointer"
        >
          <span className="text-[11px] font-mono tracking-widest uppercase opacity-70">
            {language === 'en' ? 'Scroll' : 'Gulir'}
          </span>
          <ArrowDown className="w-4 h-4" />
        </button>
      </div>
    </section>
  )
}
