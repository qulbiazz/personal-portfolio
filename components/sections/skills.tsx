'use client'

import { usePortfolioContext } from '@/components/ui/portfolio-context'
import { SkillIcon } from '@/components/ui/skill-icon'

export function Skills() {
  const { t } = usePortfolioContext()

  return (
    <section
      id="skills"
      className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 bg-secondary/45 border-t border-border"
    >
      <div className="max-w-5xl mx-auto space-y-12">
        {/* Section Heading */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-end">
          <div className="lg:col-span-7 space-y-2">
            <p className="text-xs font-mono text-muted-foreground">
              02 / {t.skills.eyebrow}
            </p>
            <h2 className="font-heading text-3xl sm:text-4xl lg:text-[2.75rem] tracking-tight text-foreground">
              {t.skills.title}{' '}
              <span className="italic text-primary">{t.skills.titleAccent}</span>
            </h2>
          </div>
          <p className="lg:col-span-5 text-sm text-muted-foreground leading-relaxed">
            {t.skills.subtitle}
          </p>
        </div>

        {/* Ruled Editorial Specification Index */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-10">
          {t.skills.categories.map((category, idx) => (
            <div
              key={category.id}
              className="border-t border-foreground/20 pt-5 flex flex-col gap-3"
            >
              <div className="flex items-baseline justify-between gap-2">
                <h3 className="text-base font-semibold text-foreground tracking-tight">
                  {category.title}
                </h3>
                <span className="font-mono text-xs text-muted-foreground">
                  0{idx + 1}
                </span>
              </div>

              <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                {category.description}
              </p>

              <div className="flex flex-wrap gap-1.5 pt-2">
                {category.items.map((item) => (
                  <span
                    key={item}
                    className="inline-flex items-center gap-1.5 text-xs font-mono px-2.5 py-1 rounded-md bg-card text-foreground border border-border"
                  >
                    <SkillIcon name={item} />
                    <span>{item}</span>
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
