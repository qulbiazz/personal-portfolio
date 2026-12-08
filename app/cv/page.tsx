import type { Metadata } from 'next'
import { Navbar } from '@/components/sections/navbar'
import { CvPageClient } from '@/components/cv/cv-page-client'

export const metadata: Metadata = {
  title: 'CV / Resume (QA & Frontend) — Qulbi Khutsi Azzumi',
  description:
    'Curriculum Vitae of Qulbi Khutsi Azzumi highlighting Software Quality Assurance (Manual Black Box Testing, Playwright E2E, API Testing), Frontend Web Development, and UI/UX Design.',
}

export default function CvPage() {
  return (
    <main className="min-h-screen bg-background text-foreground relative print:bg-white print:text-black">
      <Navbar />
      <CvPageClient />
    </main>
  )
}
