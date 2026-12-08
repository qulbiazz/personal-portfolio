'use client'

import { motion } from 'framer-motion'
import { useScrollAnimation } from '@/hooks/useScrollAnimation'
import { usePortfolioContext } from '@/components/ui/portfolio-context'
import { Trophy } from 'lucide-react'

export function Achievements() {
  const { ref, isVisible } = useScrollAnimation()
  const { t } = usePortfolioContext()

  return (
    <section
      id="achievements"
      ref={ref}
      className="py-24 px-4 sm:px-6 lg:px-8 bg-muted/30 border-t border-border"
    >
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
          transition={{ duration: 0.45 }}
          className="space-y-10"
        >
          {/* Heading */}
          <div className="space-y-3">
            <p className="text-xs text-muted-foreground font-mono font-medium uppercase tracking-widest flex items-center gap-2">
              <span className="inline-block w-5 h-[1.5px] bg-primary" />
              {t.achievements.eyebrow}
            </p>
            <h2
              className="text-foreground leading-tight"
              style={{
                fontFamily: 'var(--font-instrument-serif)',
                fontSize: 'clamp(2.2rem, 5vw, 3.25rem)',
                fontWeight: 400,
              }}
            >
              {t.achievements.title}{' '}
              <span className="italic text-primary">{t.achievements.titleAccent}</span>
            </h2>
            <p className="text-sm sm:text-base text-muted-foreground max-w-2xl leading-relaxed">
              {t.achievements.subtitle}
            </p>
          </div>

          {/* Achievements Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {t.achievements.items.map((item) => (
              <article
                key={item.title}
                className="p-6 rounded-2xl bg-card border border-border hover:border-primary/35 transition-colors flex flex-col justify-between gap-4 shadow-xs"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <div className="w-9 h-9 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center text-primary shrink-0">
                      <Trophy className="w-4 h-4" />
                    </div>
                    <span className="font-mono text-[11px] font-semibold px-2.5 py-1 rounded-full bg-muted text-muted-foreground border border-border">
                      {item.badge}
                    </span>
                  </div>

                  <h3 className="text-base font-bold text-foreground leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-xs font-semibold text-primary">{item.org}</p>
                  <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
