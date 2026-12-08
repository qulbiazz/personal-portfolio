'use client'

import { motion } from 'framer-motion'
import { useScrollAnimation } from '@/hooks/useScrollAnimation'
import { usePortfolioContext } from '@/components/ui/portfolio-context'
import { ClipboardCheck, Wrench, Code2, Sparkles } from 'lucide-react'

export function Skills() {
  const { ref, isVisible } = useScrollAnimation()
  const { t } = usePortfolioContext()

  const categoryIcons: Record<string, React.ReactNode> = {
    testing: <ClipboardCheck className="w-5 h-5 text-primary" />,
    tools: <Wrench className="w-5 h-5 text-primary" />,
    technical: <Code2 className="w-5 h-5 text-primary" />,
    supporting: <Sparkles className="w-5 h-5 text-primary" />,
  }

  return (
    <section id="skills" ref={ref} className="py-24 px-4 sm:px-6 lg:px-8 bg-background border-t border-border">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
          transition={{ duration: 0.45 }}
          className="space-y-12"
        >
          {/* Section heading */}
          <div className="space-y-3">
            <p className="text-xs text-muted-foreground font-mono font-medium uppercase tracking-widest flex items-center gap-2">
              <span className="inline-block w-5 h-[1.5px] bg-primary" />
              {t.skills.eyebrow}
            </p>
            <h2
              className="text-foreground leading-tight"
              style={{
                fontFamily: 'var(--font-instrument-serif)',
                fontSize: 'clamp(2.2rem, 5vw, 3.25rem)',
                fontWeight: 400,
              }}
            >
              {t.skills.title}{' '}
              <span className="italic text-primary">{t.skills.titleAccent}</span>
            </h2>
            <p className="text-sm sm:text-base text-muted-foreground max-w-2xl leading-relaxed">
              {t.skills.subtitle}
            </p>
          </div>

          {/* 4 Visual Categories Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {t.skills.categories.map((category) => (
              <div
                key={category.id}
                className="p-6 rounded-2xl bg-card border border-border hover:border-primary/30 transition-colors flex flex-col justify-between gap-5 shadow-xs"
              >
                <div className="space-y-2">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center shrink-0">
                      {categoryIcons[category.id] || <Code2 className="w-5 h-5 text-primary" />}
                    </div>
                    <h3 className="text-base sm:text-lg font-bold text-foreground">
                      {category.title}
                    </h3>
                  </div>
                  <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                    {category.description}
                  </p>
                </div>

                <div className="flex flex-wrap gap-2 pt-2 border-t border-border/60">
                  {category.items.map((item) => (
                    <span
                      key={item}
                      className="text-xs font-medium px-3 py-1.5 rounded-lg bg-muted/70 text-foreground border border-border hover:border-primary/35 transition-colors"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
