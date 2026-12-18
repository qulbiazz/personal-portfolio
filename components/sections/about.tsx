'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { useState } from 'react'
import { Calendar, GraduationCap, Code2, Database, Cpu, ChevronDown } from 'lucide-react'
import { useScrollAnimation } from '@/hooks/useScrollAnimation'
import { usePortfolioContext } from '@/components/ui/portfolio-context'

export function About() {
  const { ref, isVisible } = useScrollAnimation()
  const [expandedCard, setExpandedCard] = useState<number | null>(1)
  const { t } = usePortfolioContext()

  const pillarIcons = [
    <Code2 key="fullstack" className="w-5 h-5 text-primary" />,
    <Database key="backend" className="w-5 h-5 text-primary" />,
    <Cpu key="mlqa" className="w-5 h-5 text-primary" />,
  ]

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
      ref={ref}
      className="py-24 px-4 sm:px-6 lg:px-8 bg-secondary/40 border-t border-border"
    >
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
          transition={{ duration: 0.45 }}
          className="space-y-12"
        >
          {/* Section heading */}
          <div>
            <p className="text-xs text-primary font-mono font-semibold uppercase tracking-widest mb-3 flex items-center gap-2">
              <span className="inline-block w-5 h-[1.5px] bg-primary" />
              {t.about.eyebrow}
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-foreground">
              {t.about.title}{' '}
              <span className="text-primary">{t.about.titleAccent}</span>
            </h2>
          </div>

          {/* About narrative */}
          <div className="space-y-4 text-muted-foreground text-sm sm:text-base leading-relaxed max-w-4xl">
            {t.about.paragraphs.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}
          </div>

          {/* 3 Engineering Focus Pillars */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {t.about.pillars.map((pillar, idx) => (
              <div
                key={pillar.title}
                className="p-5 rounded-2xl bg-card border border-border hover:border-primary/40 transition-colors space-y-2.5"
              >
                <div className="w-9 h-9 rounded-xl bg-primary/10 border border-primary/25 flex items-center justify-center">
                  {pillarIcons[idx]}
                </div>
                <h3 className="text-sm font-bold text-foreground">{pillar.title}</h3>
                <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                  {pillar.desc}
                </p>
              </div>
            ))}
          </div>

          {/* Education */}
          <div className="space-y-4">
            <h3 className="text-lg font-bold text-foreground">{t.about.educationTitle}</h3>

            <div className="space-y-3">
              {educationDetails.map((edu) => {
                const isExpanded = expandedCard === edu.id
                return (
                  <div
                    key={edu.id}
                    className={`relative p-5 bg-card border rounded-2xl transition-colors ${
                      isExpanded ? 'border-primary/45' : 'border-border hover:border-primary/30'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => setExpandedCard(isExpanded ? null : edu.id)}
                      aria-expanded={isExpanded}
                      className="w-full text-left flex flex-col sm:flex-row sm:items-center justify-between gap-3 cursor-pointer"
                    >
                      <div className="space-y-1">
                        <div className="flex items-center gap-2 text-primary font-mono font-medium text-xs">
                          <GraduationCap className="w-4 h-4 shrink-0" />
                          <span>{edu.school}</span>
                        </div>
                        <h4 className="text-base sm:text-lg font-bold text-foreground">
                          {edu.degree}
                        </h4>
                        <p className="text-xs sm:text-sm text-muted-foreground">{edu.summary}</p>
                      </div>

                      <div className="flex items-center gap-3 self-start sm:self-center shrink-0">
                        <span className="inline-flex items-center gap-1.5 text-xs text-muted-foreground font-mono">
                          <Calendar className="w-3.5 h-3.5 text-primary" />
                          {edu.period}
                        </span>
                        <motion.span
                          animate={{ rotate: isExpanded ? 180 : 0 }}
                          transition={{ duration: 0.2 }}
                          className="text-muted-foreground"
                        >
                          <ChevronDown className="w-4 h-4" />
                        </motion.span>
                      </div>
                    </button>

                    <AnimatePresence>
                      {isExpanded && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.2 }}
                          className="overflow-hidden"
                        >
                          <ul className="mt-4 pt-4 border-t border-border space-y-2">
                            {edu.details.map((detail, dIdx) => (
                              <li
                                key={dIdx}
                                className="flex items-start gap-2.5 text-xs sm:text-sm text-muted-foreground leading-relaxed"
                              >
                                <span className="text-primary font-bold mt-0.5">▹</span>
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
        </motion.div>
      </div>
    </section>
  )
}
