'use client'

import { SkillIcon } from '@/components/ui/skill-icon'

const skillGroups = [
  {
    title: 'Frontend',
    items: ['HTML', 'CSS', 'JavaScript', 'TypeScript', 'React', 'Next.js', 'Tailwind CSS'],
  },
  {
    title: 'Backend',
    items: ['Laravel', 'PHP', 'Node.js', 'REST API'],
  },
  {
    title: 'Basis Data',
    items: ['PostgreSQL', 'MySQL'],
  },
  {
    title: 'Alat',
    items: ['Git', 'GitHub', 'Postman', 'Playwright'],
  },
]

export function Skills() {
  return (
    <section
      id="skills"
      className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 bg-secondary/45 border-t border-border"
    >
      <div className="max-w-5xl mx-auto space-y-10">
        <div className="space-y-1.5">
          <p className="font-mono text-xs text-muted-foreground">02 / Keahlian Teknis</p>
          <h2 className="font-heading text-3xl sm:text-4xl tracking-tight text-foreground">
            Teknologi <span className="italic text-primary">Utama</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {skillGroups.map((group) => (
            <div key={group.title} className="border-t border-foreground/20 pt-4 space-y-3">
              <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-foreground">
                {group.title}
              </h3>

              <div className="flex flex-wrap gap-1.5">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className="inline-flex items-center gap-1.5 text-xs font-mono px-2.5 py-1.5 rounded-md bg-card text-foreground border border-border"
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
