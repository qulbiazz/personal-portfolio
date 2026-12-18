'use client'

import { motion } from 'framer-motion'
import { useScrollAnimation } from '@/hooks/useScrollAnimation'
import { usePortfolioContext } from '@/components/ui/portfolio-context'
import {
  Code2,
  Cpu,
  Database,
  Layout,
  Server,
  ShieldCheck,
} from 'lucide-react'
import { SkillIcon } from '@/components/ui/skill-icon'

export function Skills() {
  const { ref, isVisible } = useScrollAnimation()
  const { t } = usePortfolioContext()

  const categoryIcons: Record<string, React.ReactNode> = {
    languages: <Code2 className="w-5 h-5 text-primary" />,
    frontend: <Layout className="w-5 h-5 text-primary" />,
    backend: <Server className="w-5 h-5 text-primary" />,
    database: <Database className="w-5 h-5 text-primary" />,
    ml: <Cpu className="w-5 h-5 text-primary" />,
    testing: <ShieldCheck className="w-5 h-5 text-primary" />,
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
            <p className="text-xs text-primary font-mono font-semibold uppercase tracking-widest flex items-center gap-2">
              <span className="inline-block w-5 h-[1.5px] bg-primary" />
              {t.skills.eyebrow}
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-foreground">
              {t.skills.title}{' '}
              <span className="text-primary">{t.skills.titleAccent}</span>
            </h2>
            <p className="text-sm sm:text-base text-muted-foreground max-w-2xl leading-relaxed">
              {t.skills.subtitle}
            </p>
          </div>

          {/* 6 Technical Categories */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {t.skills.categories.map((category) => (
              <div
                key={category.id}
                className="p-6 rounded-2xl bg-card border border-border hover:border-primary/40 transition-colors flex flex-col gap-4 shadow-xs"
              >
                <div className="space-y-2">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-primary/10 border border-primary/25 flex items-center justify-center shrink-0">
                      {categoryIcons[category.id] || <Code2 className="w-5 h-5 text-primary" />}
                    </div>
                    <h3 className="text-base sm:text-lg font-bold text-foreground tracking-tight">
                      {category.title}
                    </h3>
                  </div>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    {category.description}
                  </p>
                </div>

                <div className="flex flex-wrap gap-2 pt-3 border-t border-border/70">
                  {category.items.map((item) => (
                    <span
                      key={item}
                      className="inline-flex items-center gap-1.5 text-xs font-mono font-medium px-2.5 py-1.5 rounded-lg bg-secondary text-foreground border border-border hover:border-primary/40 transition-colors"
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
