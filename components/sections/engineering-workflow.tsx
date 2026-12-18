'use client'

import { motion } from 'framer-motion'
import { useScrollAnimation } from '@/hooks/useScrollAnimation'
import { usePortfolioContext } from '@/components/ui/portfolio-context'

export function EngineeringWorkflow() {
  const { ref, isVisible } = useScrollAnimation()
  const { t } = usePortfolioContext()

  return (
    <section
      id="workflow"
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
          {/* Heading */}
          <div className="space-y-3">
            <p className="text-xs text-primary font-mono font-semibold uppercase tracking-widest flex items-center gap-2">
              <span className="inline-block w-5 h-[1.5px] bg-primary" />
              {t.workflow.eyebrow}
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-foreground">
              {t.workflow.title}{' '}
              <span className="text-primary">{t.workflow.titleAccent}</span>
            </h2>
            <p className="text-sm sm:text-base text-muted-foreground max-w-2xl leading-relaxed">
              {t.workflow.subtitle}
            </p>
          </div>

          {/* 7-Step Engineering Pipeline Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {t.workflow.steps.map((item) => (
              <div
                key={item.step}
                className="p-5 rounded-2xl bg-card border border-border hover:border-primary/40 transition-colors flex flex-col gap-3"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono font-bold px-2.5 py-1 rounded-md bg-primary/10 text-primary border border-primary/25">
                    {item.step}
                  </span>
                  <span className="w-2 h-2 rounded-full bg-primary/50" />
                </div>
                <h3 className="text-sm sm:text-base font-bold text-foreground leading-snug">
                  {item.title}
                </h3>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
