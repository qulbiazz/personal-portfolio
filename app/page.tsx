import { Navbar } from '@/components/sections/navbar'
import { Hero } from '@/components/sections/hero'
import { About } from '@/components/sections/about'
import { Skills } from '@/components/sections/skills'
import { FeaturedProjects } from '@/components/sections/featured-projects'
import { Experience } from '@/components/sections/experience'
import { Achievements } from '@/components/sections/achievements'
import { Footer } from '@/components/sections/footer'

export default function Page() {
  return (
    <main className="min-h-screen bg-background text-foreground relative">
      <Navbar />
      <Hero />
      <About />
      <Skills />
      <FeaturedProjects />
      <Experience />
      <Achievements />
      <Footer />
    </main>
  )
}
