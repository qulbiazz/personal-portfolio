import Link from 'next/link'
import { ExternalLink, FolderGit2, Globe } from 'lucide-react'

interface FeaturedProjectCard {
  slug: string
  title: string
  description: string
  image?: string
  imageAlt: string
  technologies: string[]
  repoUrl?: string
  liveDemoUrl?: string
}

const featuredProjects: FeaturedProjectCard[] = [
  {
    slug: 'agelens',
    title: 'AgeLens',
    description:
      'Web application for child profile management and camera-based age verification, integrating Next.js, Laravel REST API, and FastAPI.',
    image: '/doc-project/agelens-overview.jpg',
    imageAlt: 'AgeLens application architecture and facial age verification overview',
    technologies: ['Next.js', 'TypeScript', 'Laravel', 'FastAPI', 'OpenCV'],
    repoUrl: 'https://github.com/qulbiazz/AgeLens',
  },
  {
    slug: 'lokachara',
    title: 'Lokachara',
    description:
      'Tourism booking platform with real-time seat quota reservation workflows, automated HTML invoices, and a Filament admin dashboard.',
    image: '/doc-project/lokachara-travel.png',
    imageAlt: 'Lokachara tourism booking platform interface',
    technologies: ['Laravel', 'PHP', 'Filament', 'MySQL', 'Tailwind CSS'],
    repoUrl: 'https://github.com/qulbiazz/trip_web',
  },
  {
    slug: 'inlet',
    title: 'InLET',
    description:
      'Laboratory profile website and information management system for equipment borrowing, attendance logs, and spreadsheet exports.',
    image: '/doc-project/inlet-cover.jpg',
    imageAlt: 'InLET laboratory profile and information system interface',
    technologies: ['PHP', 'PostgreSQL', 'Tailwind CSS', 'JavaScript'],
    repoUrl: 'https://github.com/qulbiazz/KEL6_PBL_LAB_IS',
  },
  {
    slug: 'hoaxcheck',
    title: 'HoaxCheck Mobile',
    description:
      'Flutter mobile application paired with a Python NLP backend to classify Indonesian news claims as potential hoax or valid information.',
    image: '/doc-project/hoaxcheck-mobile.png',
    imageAlt: 'HoaxCheck Mobile application screens for home, hoax detection, and history',
    technologies: ['Flutter', 'Dart', 'Python', 'TF-IDF', 'SVM'],
    repoUrl: 'https://github.com/qulbiazz/HoaxCheck',
  },
  {
    slug: 'hoaxcheck-web',
    title: 'HoaxCheck Web (Machine Learning)',
    description:
      'Web-based NLP classification interface powered by TF-IDF, Logistic Regression, and SVM to evaluate Indonesian news text.',
    image: '/doc-project/hoaxcheck-web.jpg',
    imageAlt: 'HoaxCheck Web Machine Learning Studio dashboard and live inference panel',
    technologies: ['Python', 'Scikit-learn', 'TF-IDF', 'Logistic Regression', 'SVM'],
    repoUrl: 'https://github.com/M-Aqilaz/HoaxCheckML',
  },
  {
    slug: 'siakad-automated-testing',
    title: 'SIAKAD Automated Testing',
    description:
      'Cross-browser Playwright and TypeScript test suite verifying portal availability and navigation links across Chromium, Firefox, and WebKit.',
    image: '/qa-evidence/siakad-cover.png',
    imageAlt: 'Playwright automated test execution terminal output for SIAKAD',
    technologies: ['Playwright', 'TypeScript', 'Automated Testing'],
    repoUrl: 'https://github.com/qulbiazz/playwright-siakad',
  },
]

export function FeaturedProjects() {
  return (
    <section
      id="projects"
      className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 bg-background border-t border-border scroll-mt-20"
    >
      <div className="max-w-5xl mx-auto space-y-10">
        <div className="space-y-1.5">
          <p className="font-mono text-xs text-muted-foreground">03 / Featured Projects</p>
          <h2 className="font-heading text-3xl sm:text-4xl tracking-tight text-foreground">
            Selected <span className="italic text-primary">Work</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {featuredProjects.map((project) => (
            <article
              key={project.slug}
              className="flex flex-col rounded-lg border border-border bg-card overflow-hidden"
            >
              {/* Consistent 16:10 Project Screenshot (uncropped) */}
              <div className="aspect-[16/10] w-full overflow-hidden border-b border-border bg-secondary/40 flex items-center justify-center">
                {project.image ? (
                  <img
                    src={project.image}
                    alt={project.imageAlt}
                    width={800}
                    height={500}
                    className="w-full h-full object-contain"
                  />
                ) : (
                  <span className="font-mono text-xs text-muted-foreground px-4 text-center">
                    Screenshot pending ({project.title})
                  </span>
                )}
              </div>

              {/* Card Body */}
              <div className="p-6 flex flex-col flex-grow justify-between gap-5">
                <div className="space-y-3">
                  <h3 className="font-heading text-2xl text-foreground tracking-tight">
                    {project.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="text-xs font-mono px-2 py-0.5 rounded-sm bg-secondary text-foreground border border-border"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Actions */}
                <div className="flex flex-wrap items-center gap-2 pt-3 border-t border-border/70">
                  {project.liveDemoUrl && (
                    <a
                      href={project.liveDemoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 min-h-[44px] px-3.5 py-2 rounded-md bg-primary text-primary-foreground text-xs font-medium hover:opacity-90 transition-opacity"
                    >
                      <Globe className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Live Demo</span>
                    </a>
                  )}
                  {project.repoUrl && (
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 min-h-[44px] px-3.5 py-2 rounded-md border border-border bg-background text-foreground text-xs font-medium hover:border-foreground/40 transition-colors"
                    >
                      <FolderGit2 className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Source Code</span>
                      <ExternalLink className="w-3 h-3 text-muted-foreground" aria-hidden="true" />
                    </a>
                  )}
                  <Link
                    href={`/projects/${project.slug}`}
                    className="inline-flex items-center min-h-[44px] px-3.5 py-2 rounded-md bg-primary text-primary-foreground text-xs font-medium hover:opacity-90 transition-opacity ml-auto"
                  >
                    Case Study
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
