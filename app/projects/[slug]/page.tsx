import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import { getQAProjectBySlug, getQAProjects } from '@/lib/qa-data'
import { QAProjectPageClient } from '@/components/qa/qa-project-page-client'

export function generateStaticParams() {
  return getQAProjects('en').map((project) => ({
    slug: project.slug,
  }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const project = getQAProjectBySlug(slug, 'en')
  if (!project) {
    return { title: 'Project Not Found — Qulbi Khutsi Azzumi' }
  }
  return {
    title: `${project.title} — Qulbi Khutsi Azzumi (QA Portfolio)`,
    description: project.tagline,
  }
}

export default async function QAProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const project = getQAProjectBySlug(slug, 'en')

  if (!project) {
    notFound()
  }

  return <QAProjectPageClient slug={slug} />
}
