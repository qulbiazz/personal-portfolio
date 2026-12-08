import { Navbar } from '@/components/sections/navbar'
import { Hero } from '@/components/sections/hero'
import { About } from '@/components/sections/about'
import { Skills } from '@/components/sections/skills'
import { QAProjects } from '@/components/sections/qa-projects'
import { Portfolio } from '@/components/sections/portfolio'
import { Experience } from '@/components/sections/experience'
import { Footer } from '@/components/sections/footer'

export default function Page() {
  return (
    <main className="min-h-screen bg-background text-foreground relative">
      <Navbar />
      <Hero />
      <About />
      <Skills />
      <QAProjects />
      <Portfolio />
      <Experience />
      <Footer />
    </main>
  )
}
