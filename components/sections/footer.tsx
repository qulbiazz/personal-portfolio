'use client'

import { useState } from 'react'
import { Check, Copy, ExternalLink, Mail } from 'lucide-react'
import { usePortfolioContext } from '@/components/ui/portfolio-context'

export function Footer() {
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
      className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 bg-secondary/45 border-t border-border"
    >
      <div className="max-w-5xl mx-auto space-y-12">
        {/* Heading */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
          <div className="lg:col-span-7 space-y-2">
            <p className="text-xs font-mono text-muted-foreground">
              06 / {t.footer.eyebrow}
            </p>
            <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl tracking-tight text-foreground">
              {t.footer.title}{' '}
              <span className="italic text-primary">{t.footer.titleAccent}</span>
            </h2>
          </div>
          <p className="lg:col-span-5 text-sm sm:text-base text-muted-foreground leading-relaxed">
            {t.footer.desc}
          </p>
        </div>

        {/* Ruled Contact Strip */}
        <div className="grid grid-cols-1 md:grid-cols-3 border-y border-border divide-y md:divide-y-0 md:divide-x divide-border">
          {/* Email */}
          <div className="py-5 md:pr-6 flex items-center justify-between gap-3">
            <a
              href={`mailto:${t.hero.email}`}
              className="min-w-0 flex-grow group space-y-1 py-1"
            >
              <p className="font-mono text-xs text-muted-foreground flex items-center gap-1.5">
                <Mail className="w-3.5 h-3.5 text-primary" aria-hidden="true" />
                <span>{t.footer.email}</span>
              </p>
              <p className="text-sm font-medium text-foreground truncate group-hover:text-primary transition-colors">
                {copied ? t.footer.copied : t.hero.email}
              </p>
            </a>
            <button
              type="button"
              onClick={handleCopyEmail}
              aria-label="Copy email address"
              className="inline-flex items-center gap-1.5 min-h-[44px] px-3 py-2 rounded-md border border-border bg-card text-xs font-mono font-medium text-foreground hover:border-foreground/40 transition-colors shrink-0"
            >
              {copied ? (
                <Check className="w-3.5 h-3.5 text-primary" aria-hidden="true" />
              ) : (
                <Copy className="w-3.5 h-3.5" aria-hidden="true" />
              )}
              <span>{copied ? 'OK' : t.footer.clickToCopy}</span>
            </button>
          </div>

          {/* GitHub */}
          <a
            href={t.hero.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="py-5 md:px-6 flex items-center justify-between gap-3 group min-h-[44px]"
          >
            <div className="min-w-0 space-y-1">
              <p className="font-mono text-xs text-muted-foreground">{t.footer.github}</p>
              <p className="text-sm font-medium text-foreground truncate group-hover:text-primary transition-colors">
                github.com/qulbiazz
              </p>
            </div>
            <ExternalLink
              className="w-4 h-4 text-muted-foreground group-hover:text-primary shrink-0"
              aria-hidden="true"
            />
          </a>

          {/* LinkedIn */}
          <a
            href={t.hero.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="py-5 md:pl-6 flex items-center justify-between gap-3 group min-h-[44px]"
          >
            <div className="min-w-0 space-y-1">
              <p className="font-mono text-xs text-muted-foreground">{t.footer.linkedin}</p>
              <p className="text-sm font-medium text-foreground truncate group-hover:text-primary transition-colors">
                in/qulbikhutsiazzumi
              </p>
            </div>
            <ExternalLink
              className="w-4 h-4 text-muted-foreground group-hover:text-primary shrink-0"
              aria-hidden="true"
            />
          </a>
        </div>

        {/* Bottom Bar */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 text-xs text-muted-foreground">
          <p>{t.footer.rights}</p>
          <p className="font-mono">{t.footer.builtWith}</p>
        </div>
      </div>
    </footer>
  )
}
