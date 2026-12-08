'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import Link from 'next/link'
import { useScrollAnimation } from '@/hooks/useScrollAnimation'
import { Mail, Check, Copy, FileText, ExternalLink, ArrowRight } from 'lucide-react'
import { usePortfolioContext } from '@/components/ui/portfolio-context'

export function Footer() {
  const { ref, isVisible } = useScrollAnimation()
  const [copied, setCopied] = useState(false)
  const { t } = usePortfolioContext()

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(t.hero.email)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <footer
      id="contact"
      ref={ref}
      className="py-24 px-4 sm:px-6 lg:px-8 bg-background border-t border-border"
    >
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
          transition={{ duration: 0.45 }}
        >
          {/* Heading */}
          <div className="mb-12">
            <p className="text-xs text-muted-foreground font-mono font-medium uppercase tracking-widest mb-3 flex items-center gap-2">
              <span className="inline-block w-5 h-[1.5px] bg-primary" />
              {t.footer.eyebrow}
            </p>
            <h2
              className="text-foreground leading-tight mb-4"
              style={{
                fontFamily: 'var(--font-instrument-serif)',
                fontSize: 'clamp(2.2rem, 5.5vw, 3.5rem)',
                fontWeight: 400,
              }}
            >
              {t.footer.title}{' '}
              <span className="italic text-primary">{t.footer.titleAccent}</span>
            </h2>
            <p className="text-muted-foreground text-sm sm:text-base max-w-xl leading-relaxed">
              {t.footer.desc}
            </p>
          </div>

          {/* 4 Contact Action Cards: Email, GitHub, LinkedIn, Download CV */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-12">
            {/* Email Card */}
            <div className="flex items-center justify-between gap-3 p-5 bg-card border border-border rounded-2xl hover:border-primary/35 transition-colors">
              <a
                href={`mailto:${t.hero.email}`}
                className="flex items-center gap-4 min-w-0 flex-grow group"
              >
                <div className="shrink-0 w-11 h-11 bg-primary/10 border border-primary/20 rounded-xl flex items-center justify-center text-primary">
                  <Mail className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <h3 className="text-foreground font-semibold text-sm">{t.footer.email}</h3>
                  <p className="text-muted-foreground text-xs sm:text-sm truncate group-hover:text-primary transition-colors">
                    {copied ? t.footer.copied : t.hero.email}
                  </p>
                </div>
              </a>
              <button
                type="button"
                onClick={handleCopyEmail}
                aria-label="Copy email address"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-border bg-muted/60 text-xs font-medium text-foreground hover:border-primary/40 hover:text-primary transition-colors cursor-pointer shrink-0"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copied ? 'OK' : t.footer.clickToCopy}</span>
              </button>
            </div>

            {/* GitHub Card */}
            <a
              href={t.hero.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between gap-3 p-5 bg-card border border-border rounded-2xl hover:border-primary/35 transition-colors group"
            >
              <div className="flex items-center gap-4 min-w-0">
                <div className="shrink-0 w-11 h-11 bg-muted rounded-xl flex items-center justify-center text-foreground group-hover:bg-primary/10 group-hover:text-primary transition-colors">
                  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path
                      fillRule="evenodd"
                      clipRule="evenodd"
                      d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
                    />
                  </svg>
                </div>
                <div className="min-w-0">
                  <h3 className="text-foreground font-semibold text-sm">{t.footer.github}</h3>
                  <p className="text-muted-foreground text-xs sm:text-sm truncate">github.com/qulbiazz</p>
                </div>
              </div>
              <ExternalLink className="w-4 h-4 text-muted-foreground group-hover:text-primary shrink-0" />
            </a>

            {/* LinkedIn Card */}
            <a
              href={t.hero.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between gap-3 p-5 bg-card border border-border rounded-2xl hover:border-primary/35 transition-colors group"
            >
              <div className="flex items-center gap-4 min-w-0">
                <div className="shrink-0 w-11 h-11 bg-muted rounded-xl flex items-center justify-center text-foreground group-hover:bg-primary/10 group-hover:text-primary transition-colors">
                  <svg
                    className="w-5 h-5"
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
                </div>
                <div className="min-w-0">
                  <h3 className="text-foreground font-semibold text-sm">{t.footer.linkedin}</h3>
                  <p className="text-muted-foreground text-xs sm:text-sm truncate">
                    in/qulbikhutsiazzumi
                  </p>
                </div>
              </div>
              <ExternalLink className="w-4 h-4 text-muted-foreground group-hover:text-primary shrink-0" />
            </a>

            {/* Interactive CV Card */}
            <Link
              href="/cv"
              className="flex items-center justify-between gap-3 p-5 bg-card border border-border rounded-2xl hover:border-primary/35 transition-colors group"
            >
              <div className="flex items-center gap-4 min-w-0">
                <div className="shrink-0 w-11 h-11 bg-primary/10 border border-primary/20 rounded-xl flex items-center justify-center text-primary">
                  <FileText className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <h3 className="text-foreground font-semibold text-sm">{t.footer.cv}</h3>
                  <p className="text-muted-foreground text-xs sm:text-sm truncate">
                    {t.footer.viewCv}
                  </p>
                </div>
              </div>
              <ArrowRight className="w-4 h-4 text-muted-foreground group-hover:text-primary shrink-0 transition-transform group-hover:translate-x-0.5" />
            </Link>
          </div>

          {/* Divider */}
          <div className="h-px bg-border mb-8" />

          {/* Bottom bar */}
          <div className="flex flex-col sm:flex-row justify-between items-center gap-3 text-xs sm:text-sm text-muted-foreground">
            <p>{t.footer.rights}</p>
            <p className="font-mono text-xs">Malang, East Java, Indonesia</p>
          </div>
        </motion.div>
      </div>
    </footer>
  )
}
