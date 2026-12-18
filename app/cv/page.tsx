import type { Metadata } from 'next'
import { Navbar } from '@/components/sections/navbar'
import { CvPageClient } from '@/components/cv/cv-page-client'

export const metadata: Metadata = {
  title: 'CV / Resume (Software Engineer) — Qulbi Khutsi Azzumi',
  description:
    'Curriculum Vitae of Qulbi Khutsi Azzumi — Software Engineer specializing in Full-Stack Web & Mobile Development, Machine Learning, Database Management, and Software Quality Assurance.',
}

export default function CvPage() {
  return (
    <main className="min-h-screen bg-background text-foreground relative print:bg-white print:text-black">
      <Navbar />
      <CvPageClient />
    </main>
  )
}
