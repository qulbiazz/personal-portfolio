'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useScrollAnimation } from '@/hooks/useScrollAnimation'
import { Calendar, Briefcase, ChevronDown, Users, Award, Trophy } from 'lucide-react'
import { usePortfolioContext } from '@/components/ui/portfolio-context'
import Image from 'next/image'

export function Experience() {
  const { ref, isVisible } = useScrollAnimation()
  const [activeTab, setActiveTab] = useState<'work' | 'organization' | 'committee'>('work')
  const [expandedCard, setExpandedCard] = useState<number | null>(5)
  const { t, language } = usePortfolioContext()

  const currentExperiences =
    (activeTab === 'work'
      ? t.experience?.items
      : activeTab === 'organization'
      ? t.experience?.orgItems
      : t.experience?.committeeItems) || []

  return (
    <section
      id="experience"
      ref={ref}
      className="py-24 px-4 sm:px-6 lg:px-8 bg-muted/30 border-t border-border overflow-hidden"
    >
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
          transition={{ duration: 0.45 }}
          className="space-y-10"
        >
          {/* Section heading */}
          <div>
            <p className="text-xs text-muted-foreground font-mono font-medium uppercase tracking-widest mb-3 flex items-center gap-2">
              <span className="inline-block w-5 h-[1.5px] bg-primary" />
              {activeTab === 'work'
                ? t.experience.subtitleWork
                : activeTab === 'organization'
                ? t.experience.subtitleOrg
                : t.experience.subtitleCommittee}
            </p>
            <h2
              className="text-foreground leading-tight"
              style={{
                fontFamily: 'var(--font-instrument-serif)',
                fontSize: 'clamp(2.2rem, 5vw, 3.25rem)',
                fontWeight: 400,
              }}
            >
              {t.experience.title}{' '}
              <span className="italic text-primary">
                {activeTab === 'work'
                  ? t.experience.titleWorkAccent
                  : activeTab === 'organization'
                  ? t.experience.titleOrgAccent
                  : t.experience.titleCommitteeAccent}
              </span>
            </h2>
          </div>

          {/* Documented Achievements */}
          <div className="space-y-3">
            <h3 className="text-xs font-mono font-bold uppercase tracking-widest text-muted-foreground flex items-center gap-2">
              <Trophy className="w-4 h-4 text-primary" />
              <span>{t.experience.achievementsTitle}</span>
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {t.experience.achievements.map((ach) => (
                <div
                  key={ach.title}
                  className="p-5 rounded-2xl bg-card border border-border hover:border-primary/30 transition-colors space-y-1.5 shadow-xs"
                >
                  <p className="text-sm sm:text-base font-bold text-foreground">{ach.title}</p>
                  <p className="text-xs font-semibold text-primary">{ach.org}</p>
                  <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed pt-1">
                    {ach.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Experience Tabs */}
          <div className="flex flex-wrap gap-2.5">
            {[
              {
                id: 'work' as const,
                label: t.experience.tabWork,
                icon: <Briefcase className="w-4 h-4" />,
              },
              {
                id: 'organization' as const,
                label: t.experience.tabOrg,
                icon: <Users className="w-4 h-4" />,
              },
              {
                id: 'committee' as const,
                label: t.experience.tabCommittee,
                icon: <Award className="w-4 h-4" />,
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
                  className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-colors cursor-pointer border flex items-center gap-2 ${
                    isSelected
                      ? 'bg-foreground text-background border-foreground'
                      : 'bg-card text-muted-foreground hover:text-foreground border-border hover:border-primary/30'
                  }`}
                >
                  {tab.icon}
                  <span>{tab.label}</span>
                </button>
              )
            })}
          </div>

          {/* Timeline List */}
          <AnimatePresence mode="wait">
            <motion.div
              key={`${activeTab}-${language}`}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="space-y-4"
            >
              {currentExperiences.map((exp) => {
                const isExpanded = expandedCard === exp.id
                return (
                  <div
                    key={exp.id}
                    className={`relative p-5 sm:p-6 bg-card rounded-2xl transition-colors border ${
                      isExpanded ? 'border-primary/40 shadow-xs' : 'border-border hover:border-primary/25'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => setExpandedCard(isExpanded ? null : exp.id)}
                      className="w-full text-left flex gap-4 sm:gap-5 items-start cursor-pointer"
                      aria-expanded={isExpanded}
                    >
                      {'logo' in exp && (exp as { logo?: string }).logo && (
                        <div className="relative w-12 h-12 rounded-xl overflow-hidden shrink-0 border border-border bg-white p-1.5 flex items-center justify-center mt-0.5">
                          <Image
                            src={(exp as { logo: string }).logo}
                            alt={exp.companies.join(' & ')}
                            width={48}
                            height={48}
                            className="w-full h-full object-contain rounded-lg"
                          />
                        </div>
                      )}

                      <div className="flex-1 min-w-0 pr-6">
                        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-1 sm:gap-2 mb-1">
                          <h3 className="font-bold text-base sm:text-lg text-foreground leading-tight">
                            {exp.title}
                          </h3>
                          <div className="flex items-center gap-1.5 text-xs text-muted-foreground shrink-0 font-mono">
                            <Calendar className="w-3.5 h-3.5" />
                            <span>{exp.period}</span>
                          </div>
                        </div>

                        <p className="text-primary font-semibold text-xs sm:text-sm mb-1.5">
                          {exp.companies.join(' & ')}
                        </p>
                        <p className="text-muted-foreground text-xs sm:text-sm leading-relaxed">
                          {exp.description}
                        </p>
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
                          <ul className="mt-4 pt-4 border-t border-border/60 space-y-2 text-xs sm:text-sm text-muted-foreground">
                            {exp.bullets.map((bullet, bIdx) => (
                              <li key={bIdx} className="flex gap-2 items-start leading-relaxed">
                                <span className="mt-1.5 shrink-0 w-1.5 h-1.5 rounded-full bg-primary/70" />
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
