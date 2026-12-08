'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { useState } from 'react'
import Image from 'next/image'
import { Calendar, GraduationCap, Code2, ShieldCheck, Layers, ChevronDown } from 'lucide-react'
import { useScrollAnimation } from '@/hooks/useScrollAnimation'
import { usePortfolioContext } from '@/components/ui/portfolio-context'

export function About() {
  const { ref, isVisible } = useScrollAnimation()
  const [expandedCard, setExpandedCard] = useState<number | null>(1)
  const { t } = usePortfolioContext()

  const pillarIcons = [
    <Code2 key="fe" className="w-5 h-5 text-primary" />,
    <ShieldCheck key="qa" className="w-5 h-5 text-primary" />,
    <Layers key="ux" className="w-5 h-5 text-primary" />,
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
    <section id="about" ref={ref} className="py-24 px-4 sm:px-6 lg:px-8 bg-muted/25 border-t border-border">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
          transition={{ duration: 0.45 }}
          className="space-y-12"
        >
          {/* Section heading */}
          <div>
            <p className="text-xs text-muted-foreground font-mono font-medium uppercase tracking-widest mb-3 flex items-center gap-2">
              <span className="inline-block w-5 h-[1.5px] bg-primary" />
              {t.about.eyebrow}
            </p>
            <h2
              className="text-foreground leading-tight"
              style={{
                fontFamily: 'var(--font-instrument-serif)',
                fontSize: 'clamp(2.2rem, 5vw, 3.25rem)',
                fontWeight: 400,
              }}
            >
              {t.about.title}{' '}
              <span className="italic text-primary">{t.about.titleAccent}</span>
            </h2>
          </div>

          {/* About text + Photo */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
            <div className="md:col-span-8 space-y-4 text-muted-foreground text-sm sm:text-base leading-relaxed">
              {t.about.paragraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>
            <div className="md:col-span-4 flex justify-center md:justify-end">
              <div className="relative w-44 h-56 rounded-2xl overflow-hidden border border-border bg-muted shadow-sm">
                <Image
                  src="/profile.jpg"
                  alt="Qulbi Khutsi Azzumi"
                  fill
                  className="object-cover object-top"
                />
              </div>
            </div>
          </div>

          {/* 3 Clean Focus Pillars */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {t.about.pillars.map((pillar, idx) => (
              <div
                key={pillar.title}
                className="p-5 rounded-2xl bg-card border border-border hover:border-primary/30 transition-colors space-y-2.5"
              >
                <div className="w-9 h-9 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center">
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
            <h3
              className="text-xl italic text-primary"
              style={{ fontFamily: 'var(--font-instrument-serif)' }}
            >
              {t.about.educationTitle}
            </h3>

            <div className="space-y-3">
              {educationDetails.map((edu) => {
                const isExpanded = expandedCard === edu.id
                return (
                  <div
                    key={edu.id}
                    className={`relative p-5 bg-card border rounded-2xl transition-colors ${
                      isExpanded ? 'border-primary/40 shadow-xs' : 'border-border hover:border-primary/25'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => setExpandedCard(isExpanded ? null : edu.id)}
                      className="w-full text-left flex gap-4 items-start cursor-pointer"
                      aria-expanded={isExpanded}
                    >
                      <div
                        className={`p-2.5 rounded-xl shrink-0 transition-colors ${
                          isExpanded ? 'bg-primary/15 text-primary' : 'bg-muted text-muted-foreground'
                        }`}
                      >
                        <GraduationCap className="w-5 h-5" />
                      </div>
                      <div className="flex-grow pr-6">
                        <h4 className="font-bold text-base text-foreground leading-tight">
                          {edu.degree}
                        </h4>
                        <p className="text-primary text-sm mt-0.5 font-semibold">{edu.school}</p>
                        <div className="flex flex-wrap items-center gap-1.5 text-muted-foreground text-xs mt-1.5">
                          <Calendar className="w-3.5 h-3.5 shrink-0" />
                          <span>{edu.period}</span>
                          <span className="mx-1">•</span>
                          <span>{edu.summary}</span>
                        </div>
                      </div>
                      <ChevronDown
                        className={`w-4 h-4 text-muted-foreground shrink-0 mt-1 transition-transform duration-200 ${
                          isExpanded ? 'rotate-180 text-primary' : ''
                        }`}
                      />
                    </button>

                    <AnimatePresence initial={false}>
                      {isExpanded && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.2 }}
                          className="overflow-hidden"
                        >
                          <ul className="mt-4 pt-4 border-t border-border/60 space-y-2 text-xs sm:text-sm text-muted-foreground list-disc list-inside">
                            {edu.details.map((detail, index) => (
                              <li key={index} className="leading-relaxed">
                                {detail}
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
