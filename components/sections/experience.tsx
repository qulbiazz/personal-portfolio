interface ExperienceItem {
  role: string
  organization: string
  period: string
  bullets: [string, string]
}

const engineeringExperiences: ExperienceItem[] = [
  {
    role: 'Full-Stack & ML Integration Contributor (AgeLens)',
    organization: 'Politeknik Negeri Malang',
    period: '2026',
    bullets: [
      'Implemented authentication flows, camera-based face verification UI, and protected content catalog integration.',
      'Connected Next.js frontend, Laravel 13 REST API, and FastAPI inference endpoints with server-side access checks.',
    ],
  },
  {
    role: 'Mobile & Machine Learning Developer (HoaxCheck)',
    organization: 'Politeknik Negeri Malang',
    period: '2025 - 2026',
    bullets: [
      'Implemented Indonesian text preprocessing, TF-IDF vectorization, and Logistic Regression / SVM classifiers in Python.',
      'Built the Flutter mobile interface and web ML integration for submitting claims and displaying classification outputs.',
    ],
  },
  {
    role: 'Project Manager & Full-Stack Contributor (Lokachara)',
    organization: 'Politeknik Negeri Malang',
    period: '2025 - 2026',
    bullets: [
      'Built responsive Blade and Tailwind CSS views connected to Laravel controllers and MySQL seat-quota logic.',
      'Executed Black Box functional testing against system specifications and verified edge cases with PHPUnit.',
    ],
  },
  {
    role: 'Project Manager & Full-Stack Contributor (InLET)',
    organization: 'Politeknik Negeri Malang',
    period: '2025',
    bullets: [
      'Developed public portal modules, AJAX equipment availability checks, borrowing workflows, and spreadsheet exports.',
      'Coordinated team sprint tasks and verified PostgreSQL query integration and bug fixes.',
    ],
  },
  {
    role: 'QA Automation Student Researcher (SIAKAD)',
    organization: 'Politeknik Negeri Malang',
    period: '2026',
    bullets: [
      'Authored cross-browser Playwright and TypeScript tests across Chromium, Firefox, and WebKit.',
      'Documented execution results (7/9 browser runs passed) and a reproducible cross-browser locator defect.',
    ],
  },
]

export function Experience() {
  return (
    <section
      id="experience"
      className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 bg-secondary/45 border-t border-border"
    >
      <div className="max-w-5xl mx-auto space-y-10">
        <div className="space-y-1.5">
          <p className="font-mono text-xs text-muted-foreground">04 / Experience</p>
          <h2 className="font-heading text-3xl sm:text-4xl tracking-tight text-foreground">
            Engineering <span className="italic text-primary">Timeline</span>
          </h2>
        </div>

        <ol className="divide-y divide-border border-y border-border">
          {engineeringExperiences.map((exp) => (
            <li
              key={exp.role}
              className="py-6 grid grid-cols-1 md:grid-cols-12 gap-4 items-start"
            >
              <div className="md:col-span-4 space-y-1">
                <p className="font-mono text-xs text-primary font-medium">{exp.period}</p>
                <p className="font-mono text-xs text-muted-foreground">{exp.organization}</p>
              </div>

              <div className="md:col-span-8 space-y-2.5">
                <h3 className="text-base sm:text-lg font-semibold text-foreground leading-snug">
                  {exp.role}
                </h3>
                <ul className="space-y-1.5">
                  {exp.bullets.map((bullet, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2.5 text-sm text-muted-foreground leading-relaxed"
                    >
                      <span className="text-primary font-mono text-xs mt-1">-</span>
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
