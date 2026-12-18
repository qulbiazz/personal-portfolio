'use client'

import { usePortfolioContext } from '@/components/ui/portfolio-context'

export function EngineeringWorkflow() {
  const { t } = usePortfolioContext()

  return (
    <section
      id="workflow"
      className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 bg-background border-t border-border"
    >
      <div className="max-w-5xl mx-auto space-y-12">
        {/* Heading */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-end">
          <div className="lg:col-span-7 space-y-2">
            <p className="text-xs font-mono text-muted-foreground">
              05 / {t.workflow.eyebrow}
            </p>
            <h2 className="font-heading text-3xl sm:text-4xl lg:text-[2.75rem] tracking-tight text-foreground">
              {t.workflow.title}{' '}
              <span className="italic text-primary">{t.workflow.titleAccent}</span>
            </h2>
          </div>
          <p className="lg:col-span-5 text-sm text-muted-foreground leading-relaxed">
            {t.workflow.subtitle}
          </p>
        </div>

        {/* Numbered Editorial Process */}
        <ol className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-0 border-t border-border">
          {t.workflow.steps.map((item) => (
            <li
              key={item.step}
              className="py-6 border-b border-border grid grid-cols-12 gap-3 items-baseline"
            >
              <span className="col-span-2 font-mono text-xs font-medium text-primary">
                {item.step}
              </span>
              <div className="col-span-10 space-y-1.5">
                <h3 className="text-base font-semibold text-foreground leading-snug">
                  {item.title}
                </h3>
                <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                  {item.desc}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
