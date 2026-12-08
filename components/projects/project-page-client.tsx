'use client'

import { Navbar } from '@/components/sections/navbar'
import { Footer } from '@/components/sections/footer'
import { QAProjectDetail } from '@/components/qa/qa-project-detail'
import { FrontendProjectDetail } from '@/components/projects/frontend-project-detail'
import { UIUXProjectDetail } from '@/components/projects/uiux-project-detail'
import { usePortfolioContext } from '@/components/ui/portfolio-context'
import { getQAProjects } from '@/lib/qa-data'
import {
  getFrontendProjects,
  getUIUXProjects,
  getProjectBySlug,
} from '@/lib/projects-data'

export function ProjectPageClient({ slug }: { slug: string }) {
  const { language } = usePortfolioContext()
  const project = getProjectBySlug(slug, language)

  if (!project) return null

  return (
    <main className="min-h-screen bg-background text-foreground relative">
      <Navbar />
      {project.kind === 'frontend' ? (
        <FrontendProjectDetail
          project={project.data}
          language={language}
          siblingProjects={getFrontendProjects(language).filter((p) => p.slug !== slug)}
        />
      ) : project.kind === 'qa' ? (
        <QAProjectDetail
          project={project.data}
          language={language}
          siblingProjects={getQAProjects(language).filter((p) => p.slug !== slug)}
        />
      ) : (
        <UIUXProjectDetail
          project={project.data}
          language={language}
          siblingProjects={getUIUXProjects(language).filter((p) => p.slug !== slug)}
        />
      )}
      <Footer />
    </main>
  )
}
