'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useScrollAnimation } from '@/hooks/useScrollAnimation'
import { Calendar, Code2, ShieldCheck, Layers, ChevronDown } from 'lucide-react'
import { usePortfolioContext } from '@/components/ui/portfolio-context'

export function Experience() {
  const { ref, isVisible } = useScrollAnimation()
  const [activeTab, setActiveTab] = useState<'all' | 'dev' | 'qa'>('all')
  const [expandedCard, setExpandedCard] = useState<number | null>(1)
  const { t, language } = usePortfolioContext()

  const items = t.experience.items.filter(
    (item) => activeTab === 'all' || item.category === activeTab
  )

  return (
    <section
      id="experience"
      ref={ref}
      className="py-24 px-4 sm:px-6 lg:px-8 bg-background border-t border-border overflow-hidden"
    >
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
          transition={{ duration: 0.45 }}
          className="space-y-10"
        >
          {/* Section heading */}
          <div className="space-y-3">
            <p className="text-xs text-primary font-mono font-semibold uppercase tracking-widest flex items-center gap-2">
              <span className="inline-block w-5 h-[1.5px] bg-primary" />
              {t.experience.eyebrow}
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-foreground">
              {t.experience.title}{' '}
              <span className="text-primary">{t.experience.titleAccent}</span>
            </h2>
            <p className="text-sm sm:text-base text-muted-foreground max-w-2xl leading-relaxed">
              {t.experience.subtitle}
            </p>
          </div>

          {/* Filter Tabs */}
          <div className="flex flex-wrap gap-2.5">
            {[
              {
                id: 'all' as const,
                label: t.experience.tabAll,
                icon: <Layers className="w-4 h-4" />,
              },
              {
                id: 'dev' as const,
                label: t.experience.tabDev,
                icon: <Code2 className="w-4 h-4" />,
              },
              {
                id: 'qa' as const,
                label: t.experience.tabQa,
                icon: <ShieldCheck className="w-4 h-4" />,
              },
            ].map((tab) => {
              const isSelected = activeTab === tab.id
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => {
                    setActiveTab(tab.id)
                    setExpandedCard(null)
                  }}
                  className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-colors cursor-pointer border flex items-center gap-2 ${
                    isSelected
                      ? 'bg-primary text-primary-foreground border-primary'
                      : 'bg-card text-muted-foreground hover:text-foreground border-border hover:border-primary/40'
                  }`}
                >
                  {tab.icon}
                  <span>{tab.label}</span>
                </button>
              )
            })}
          </div>

          {/* Experience Timeline */}
          <AnimatePresence mode="wait">
            <motion.div
              key={`${activeTab}-${language}`}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="space-y-4"
            >
              {items.map((exp) => {
                const isExpanded = expandedCard === exp.id
                return (
                  <div
                    key={exp.id}
                    className={`rounded-2xl bg-card border transition-colors p-5 sm:p-6 ${
                      isExpanded ? 'border-primary/45' : 'border-border hover:border-primary/30'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => setExpandedCard(isExpanded ? null : exp.id)}
                      aria-expanded={isExpanded}
                      className="w-full text-left flex flex-col sm:flex-row sm:items-center justify-between gap-3 cursor-pointer"
                    >
                      <div className="space-y-1">
                        <p className="text-xs font-mono text-primary font-semibold">
                          {exp.organization}
                        </p>
                        <h3 className="text-base sm:text-lg font-bold text-foreground">
                          {exp.title}
                        </h3>
                        <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                          {exp.description}
                        </p>
                      </div>

                      <div className="flex items-center gap-3 self-start sm:self-center shrink-0">
                        <span className="inline-flex items-center gap-1.5 text-xs font-mono text-muted-foreground">
                          <Calendar className="w-3.5 h-3.5 text-primary" />
                          {exp.period}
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
                            {exp.bullets.map((bullet, bIdx) => (
                              <li
                                key={bIdx}
                                className="flex items-start gap-2.5 text-xs sm:text-sm text-muted-foreground leading-relaxed"
                              >
                                <span className="text-primary font-bold mt-0.5">▹</span>
                                <span>{bullet}</span>
                              </li>
                            ))}
                          </ul>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                )
              })}
            </motion.div>
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  )
}
