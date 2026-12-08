'use client'

import { Navbar } from '@/components/sections/navbar'
import { Footer } from '@/components/sections/footer'
import { QAProjectDetail } from '@/components/qa/qa-project-detail'
import { usePortfolioContext } from '@/components/ui/portfolio-context'
import { getQAProjectBySlug, getQAProjects } from '@/lib/qa-data'

export function QAProjectPageClient({ slug }: { slug: string }) {
  const { language } = usePortfolioContext()
  const project = getQAProjectBySlug(slug, language)
  const siblings = getQAProjects(language).filter((p) => p.slug !== slug)

  if (!project) return null

  return (
    <main className="min-h-screen bg-background text-foreground relative">
      <Navbar />
      <QAProjectDetail
        project={project}
        language={language}
        siblingProjects={siblings}
      />
      <Footer />
    </main>
  )
}
