'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { useState } from 'react'
import { ChevronDown } from 'lucide-react'
import { usePortfolioContext } from '@/components/ui/portfolio-context'

export function About() {
  const [expandedCard, setExpandedCard] = useState<number | null>(1)
  const { t } = usePortfolioContext()

  const educationDetails = [
    {
      id: 1,
      degree: t.about.polinema.degree,
      school: t.about.polinema.school,
      period: t.about.polinema.period,
      summary: t.about.polinema.summary,
      details: t.about.polinema.details,
    },
    {
      id: 2,
      degree: t.about.smk.degree,
      school: t.about.smk.school,
      period: t.about.smk.period,
      summary: t.about.smk.summary,
      details: t.about.smk.details,
    },
  ]

  return (
    <section
      id="about"
      className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 bg-background border-t border-border"
    >
      <div className="max-w-5xl mx-auto space-y-12">
        {/* Section Heading */}
        <div className="space-y-2">
          <p className="text-xs font-mono text-muted-foreground">
            01 / {t.about.eyebrow}
          </p>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-[2.75rem] tracking-tight text-foreground">
            {t.about.title}{' '}
            <span className="italic text-primary">{t.about.titleAccent}</span>
          </h2>
        </div>

        {/* 2-Column Editorial Layout: Narrative + Focus List | Education */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left: Narrative & Engineering Focus */}
          <div className="lg:col-span-7 space-y-8">
            <div className="space-y-4 text-muted-foreground text-sm sm:text-base leading-relaxed">
              {t.about.paragraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            <div className="border-t border-border divide-y divide-border">
              {t.about.pillars.map((pillar, idx) => (
                <div key={pillar.title} className="py-4 grid grid-cols-12 gap-3 items-baseline">
                  <span className="col-span-2 sm:col-span-1 font-mono text-xs text-primary font-medium">
                    0{idx + 1}
                  </span>
                  <div className="col-span-10 sm:col-span-11 space-y-1">
                    <h3 className="text-sm sm:text-base font-semibold text-foreground">
                      {pillar.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                      {pillar.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Education */}
          <div className="lg:col-span-5 space-y-4">
            <h3 className="font-mono text-xs font-semibold text-muted-foreground border-b border-border pb-2">
              {t.about.educationTitle}
            </h3>

            <div className="divide-y divide-border border-b border-border">
              {educationDetails.map((edu) => {
                const isExpanded = expandedCard === edu.id
                return (
                  <div key={edu.id} className="py-4">
                    <button
                      type="button"
                      onClick={() => setExpandedCard(isExpanded ? null : edu.id)}
                      aria-expanded={isExpanded}
                      className="w-full text-left flex items-start justify-between gap-3 min-h-[44px]"
                    >
                      <div className="space-y-1">
                        <p className="text-xs font-mono text-primary font-medium">
                          {edu.period} · {edu.school}
                        </p>
                        <h4 className="text-base font-semibold text-foreground leading-snug">
                          {edu.degree}
                        </h4>
                        <p className="text-xs sm:text-sm text-muted-foreground">
                          {edu.summary}
                        </p>
                      </div>

                      <ChevronDown
                        aria-hidden="true"
                        className={`w-4 h-4 text-muted-foreground shrink-0 mt-1 transition-transform duration-200 ${
                          isExpanded ? 'rotate-180' : ''
                        }`}
                      />
                    </button>

                    <AnimatePresence>
                      {isExpanded && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.18 }}
                          className="overflow-hidden"
                        >
                          <ul className="mt-3 pt-3 border-t border-border/70 space-y-2">
                            {edu.details.map((detail, dIdx) => (
                              <li
                                key={dIdx}
                                className="flex items-start gap-2.5 text-xs sm:text-sm text-muted-foreground leading-relaxed"
                              >
                                <span className="text-primary font-mono text-xs mt-0.5">-</span>
                                <span>{detail}</span>
                              </li>
                            ))}
                          </ul>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
