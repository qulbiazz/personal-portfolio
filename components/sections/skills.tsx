'use client'

import { motion } from 'framer-motion'
import { useScrollAnimation } from '@/hooks/useScrollAnimation'
import { usePortfolioContext } from '@/components/ui/portfolio-context'
import { Code2, Palette, ShieldCheck } from 'lucide-react'
import { SkillIcon } from '@/components/ui/skill-icon'

export function Skills() {
  const { ref, isVisible } = useScrollAnimation()
  const { t } = usePortfolioContext()

  const categoryIcons: Record<string, React.ReactNode> = {
    frontend: <Code2 className="w-5 h-5 text-primary" />,
    qa: <ShieldCheck className="w-5 h-5 text-primary" />,
    uiux: <Palette className="w-5 h-5 text-primary" />,
  }

  return (
    <section
      id="skills"
      ref={ref}
      className="py-24 px-4 sm:px-6 lg:px-8 bg-background border-t border-border"
    >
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

          {/* Skill Categories: Frontend Development, Quality Assurance & UI/UX Design */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {t.skills.categories.map((category) => (
              <div
                key={category.id}
                className="p-6 sm:p-7 rounded-2xl bg-card border border-border hover:border-primary/35 transition-colors flex flex-col gap-5 shadow-xs"
              >
                <div className="space-y-2.5 lg:min-h-[7.25rem]">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center shrink-0">
                      {categoryIcons[category.id] || <Code2 className="w-5 h-5 text-primary" />}
                    </div>
                    <h3 className="text-lg sm:text-xl font-bold text-foreground tracking-tight">
                      {category.title}
                    </h3>
                  </div>
                  <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                    {category.description}
                  </p>
                </div>

                <div className="flex flex-wrap gap-2 pt-4 border-t border-border/60">
                  {category.items.map((item) => (
                    <span
                      key={item}
                      className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium px-3 py-1.5 rounded-lg bg-muted/70 text-foreground border border-border hover:border-primary/35 transition-colors"
                    >
                      <SkillIcon name={item} />
                      <span>{item}</span>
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
