import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import { getAllProjectSlugs, getProjectBySlug } from '@/lib/projects-data'
import { ProjectPageClient } from '@/components/projects/project-page-client'

export function generateStaticParams() {
  return getAllProjectSlugs().map((slug) => ({ slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const project = getProjectBySlug(slug, 'en')
  if (!project) {
    return { title: 'Project Not Found — Qulbi Khutsi Azzumi' }
  }
  return {
    title: `${project.data.title} — Qulbi Khutsi Azzumi`,
    description: project.data.tagline,
  }
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const project = getProjectBySlug(slug, 'en')

  if (!project) {
    notFound()
  }

  return <ProjectPageClient slug={slug} />
}
