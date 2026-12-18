'use client'

import { useState } from 'react'
import { Check, Copy, ExternalLink, Mail, MapPin } from 'lucide-react'

const EMAIL = 'qulbiazzumi29@gmail.com'
const GITHUB_URL = 'https://github.com/qulbiazz'
const LINKEDIN_URL = 'https://www.linkedin.com/in/qulbikhutsiazzumi/'

export function Footer() {
  const [copied, setCopied] = useState(false)

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(EMAIL)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <footer
      id="contact"
      className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 bg-background border-t border-border"
    >
      <div className="max-w-5xl mx-auto space-y-10">
        {/* Heading & Primary CTA */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-2 max-w-xl">
            <p className="font-mono text-xs text-muted-foreground">05 / Contact</p>
            <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl tracking-tight text-foreground">
              Have a project or opportunity in mind?{' '}
              <span className="italic text-primary">Let&apos;s connect.</span>
            </h2>
          </div>

          <a
            href={`mailto:${EMAIL}`}
            className="inline-flex items-center justify-center gap-2 min-h-[44px] px-6 py-2.5 rounded-md bg-primary text-primary-foreground text-sm font-medium hover:opacity-90 transition-opacity shrink-0 self-start md:self-auto"
          >
            <Mail className="w-4 h-4" aria-hidden="true" />
            <span>Send Email</span>
          </a>
        </div>

        {/* Contact Details */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-y border-border divide-y sm:divide-y-0 sm:divide-x divide-border">
          {/* Email + Copy */}
          <div className="py-5 sm:pr-5 flex items-center justify-between gap-2">
            <div className="min-w-0 space-y-1">
              <p className="font-mono text-xs text-muted-foreground">Email</p>
              <a
                href={`mailto:${EMAIL}`}
                className="block text-sm font-medium text-foreground truncate hover:text-primary transition-colors"
              >
                {EMAIL}
              </a>
            </div>
            <button
              type="button"
              onClick={handleCopyEmail}
              aria-label="Copy email address"
              className="inline-flex items-center gap-1 min-h-[44px] px-2.5 py-2 rounded-md border border-border bg-card text-xs font-mono text-foreground hover:border-foreground/40 transition-colors shrink-0"
            >
              {copied ? (
                <Check className="w-3.5 h-3.5 text-primary" aria-hidden="true" />
              ) : (
                <Copy className="w-3.5 h-3.5" aria-hidden="true" />
              )}
              <span>{copied ? 'Copied' : 'Copy'}</span>
            </button>
          </div>

          {/* GitHub */}
          <a
            href={GITHUB_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="py-5 sm:px-5 flex items-center justify-between gap-2 group min-h-[44px]"
          >
            <div className="min-w-0 space-y-1">
              <p className="font-mono text-xs text-muted-foreground">GitHub</p>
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
            href={LINKEDIN_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="py-5 sm:px-5 flex items-center justify-between gap-2 group min-h-[44px]"
          >
            <div className="min-w-0 space-y-1">
              <p className="font-mono text-xs text-muted-foreground">LinkedIn</p>
              <p className="text-sm font-medium text-foreground truncate group-hover:text-primary transition-colors">
                in/qulbikhutsiazzumi
              </p>
            </div>
            <ExternalLink
              className="w-4 h-4 text-muted-foreground group-hover:text-primary shrink-0"
              aria-hidden="true"
            />
          </a>

          {/* Location */}
          <div className="py-5 sm:pl-5 space-y-1">
            <p className="font-mono text-xs text-muted-foreground flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-primary" aria-hidden="true" />
              <span>Location</span>
            </p>
            <p className="text-sm font-medium text-foreground">Malang, Indonesia</p>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 text-xs text-muted-foreground">
          <p>© 2026 Qulbi Khutsi Azzumi</p>
          <p className="font-mono">Next.js · TypeScript · Tailwind CSS</p>
        </div>
      </div>
    </footer>
  )
}
