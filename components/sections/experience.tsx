'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronDown } from 'lucide-react'
import { usePortfolioContext } from '@/components/ui/portfolio-context'

export function Experience() {
  const [activeTab, setActiveTab] = useState<'all' | 'dev' | 'qa'>('all')
  const [expandedCard, setExpandedCard] = useState<number | null>(1)
  const { t, language } = usePortfolioContext()

  const items = t.experience.items.filter(
    (item) => activeTab === 'all' || item.category === activeTab
  )

  return (
    <section
      id="experience"
      className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 bg-secondary/45 border-t border-border"
    >
      <div className="max-w-5xl mx-auto space-y-10">
        {/* Heading */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-end">
          <div className="lg:col-span-7 space-y-2">
            <p className="text-xs font-mono text-muted-foreground">
              04 / {t.experience.eyebrow}
            </p>
            <h2 className="font-heading text-3xl sm:text-4xl lg:text-[2.75rem] tracking-tight text-foreground">
              {t.experience.title}{' '}
              <span className="italic text-primary">{t.experience.titleAccent}</span>
            </h2>
          </div>
          <p className="lg:col-span-5 text-sm text-muted-foreground leading-relaxed">
            {t.experience.subtitle}
          </p>
        </div>

        {/* Filter Tabs */}
        <div role="group" aria-label="Filter experience by role" className="flex flex-wrap gap-2">
          {[
            { id: 'all' as const, label: t.experience.tabAll },
            { id: 'dev' as const, label: t.experience.tabDev },
            { id: 'qa' as const, label: t.experience.tabQa },
          ].map((tab) => {
            const isSelected = activeTab === tab.id
            return (
              <button
                key={tab.id}
                type="button"
                aria-pressed={isSelected}
                onClick={() => {
                  setActiveTab(tab.id)
                  setExpandedCard(null)
                }}
                className={`min-h-[44px] px-4 py-2 rounded-md text-xs sm:text-sm font-medium transition-colors border ${
                  isSelected
                    ? 'bg-primary text-primary-foreground border-primary'
                    : 'bg-card text-foreground border-border hover:border-foreground/40'
                }`}
              >
                {tab.label}
              </button>
            )
          })}
        </div>

        {/* Editorial Chronological Index */}
        <div key={`${activeTab}-${language}`} className="divide-y divide-border border-y border-border">
          {items.map((exp) => {
            const isExpanded = expandedCard === exp.id
            return (
              <div key={exp.id} className="py-6">
                <button
                  type="button"
                  onClick={() => setExpandedCard(isExpanded ? null : exp.id)}
                  aria-expanded={isExpanded}
                  className="w-full text-left grid grid-cols-1 lg:grid-cols-12 gap-4 items-start min-h-[44px]"
                >
                  <div className="lg:col-span-4 space-y-1">
                    <p className="text-xs font-mono text-primary font-medium">{exp.period}</p>
                    <p className="text-xs font-mono text-muted-foreground">{exp.organization}</p>
                  </div>

                  <div className="lg:col-span-8 flex items-start justify-between gap-4">
                    <div className="space-y-1.5">
                      <h3 className="text-base sm:text-lg font-semibold text-foreground leading-snug">
                        {exp.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                        {exp.description}
                      </p>
                    </div>
                    <ChevronDown
                      aria-hidden="true"
                      className={`w-4 h-4 text-muted-foreground shrink-0 mt-1 transition-transform duration-200 ${
                        isExpanded ? 'rotate-180' : ''
                      }`}
                    />
                  </div>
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
                      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 mt-4 pt-4 border-t border-border/70">
                        <div className="hidden lg:block lg:col-span-4" />
                        <ul className="lg:col-span-8 space-y-2">
                          {exp.bullets.map((bullet, bIdx) => (
                            <li
                              key={bIdx}
                              className="flex items-start gap-2.5 text-xs sm:text-sm text-muted-foreground leading-relaxed"
                            >
                              <span className="text-primary font-mono text-xs mt-0.5">-</span>
                              <span>{bullet}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
