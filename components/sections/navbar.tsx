'use client'

import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion'
import { useState, useEffect } from 'react'
import { usePathname, useRouter } from 'next/navigation'
import Link from 'next/link'
import { smoothScrollToId } from '@/lib/scroll-utils'
import { usePortfolioContext } from '@/components/ui/portfolio-context'
import { Sun, Moon, Menu, X, Download } from 'lucide-react'

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('hero')

  const pathname = usePathname()
  const router = useRouter()
  const isHome = pathname === '/'

  const { language, setLanguage, theme, setTheme, t } = usePortfolioContext()

  const navItems: { label: string; href: string }[] = [
    { label: t.nav.home, href: 'hero' },
    { label: t.nav.about, href: 'about' },
    { label: t.nav.skills, href: 'skills' },
    { label: t.nav.projects, href: 'projects' },
    { label: t.nav.experience, href: 'experience' },
    { label: t.nav.contact, href: 'contact' },
  ]

  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    restDelta: 0.001,
  })

  const navigateToSection = (id: string) => {
    if (isHome) {
      smoothScrollToId(id)
    } else {
      router.push(id === 'hero' ? '/' : `/#${id}`)
    }
    setMobileMenuOpen(false)
  }

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40)

      if (!isHome) {
        if (pathname.startsWith('/projects/')) {
          setActiveSection('projects')
        }
        return
      }

      const isAtBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 50
      if (isAtBottom) {
        setActiveSection('contact')
      } else if (window.scrollY < 100) {
        setActiveSection('hero')
      }
    }

    window.addEventListener('scroll', handleScroll, { passive: true })

    const sections = ['hero', 'about', 'skills', 'projects', 'experience', 'contact']
    const observers = isHome
      ? sections.map((id) => {
          const el = document.getElementById(id)
          if (!el) return null

          const observer = new IntersectionObserver(
            ([entry]) => {
              if (entry.isIntersecting) {
                setActiveSection(id)
              }
            },
            { rootMargin: '-20% 0px -50% 0px' }
          )

          observer.observe(el)
          return { observer, el }
        })
      : []

    handleScroll()

    return () => {
      window.removeEventListener('scroll', handleScroll)
      observers.forEach((obs) => {
        if (obs) obs.observer.unobserve(obs.el)
      })
    }
  }, [isHome, pathname])

  return (
    <header>
      <nav
        aria-label="Primary Navigation"
        className={`fixed top-0 w-full z-50 transition-colors duration-200 ${
          scrolled || !isHome
            ? 'backdrop-blur-md bg-background/90 border-b border-border'
            : 'bg-background/80 border-b border-transparent'
        }`}
      >
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Editorial Wordmark */}
            <button
              type="button"
              onClick={() => navigateToSection('hero')}
              className="flex items-baseline gap-1.5 group shrink-0 min-h-[44px] py-2"
            >
              <span className="font-heading text-xl sm:text-2xl text-foreground group-hover:text-primary transition-colors">
                Qulbi Azzumi
              </span>
              <span className="font-mono text-[11px] text-muted-foreground">.dev</span>
            </button>

            {/* Desktop Nav Links */}
            <div className="hidden lg:flex items-center gap-1">
              {navItems.map((item) => {
                const isActive = activeSection === item.href
                return (
                  <button
                    key={item.href}
                    type="button"
                    onClick={() => navigateToSection(item.href)}
                    className={`relative px-3 py-2 text-sm font-medium transition-colors whitespace-nowrap min-h-[40px] ${
                      isActive
                        ? 'text-foreground'
                        : 'text-muted-foreground hover:text-foreground'
                    }`}
                  >
                    {item.label}
                    {isActive && (
                      <span
                        aria-hidden="true"
                        className="absolute bottom-1 left-3 right-3 h-[1.5px] bg-primary"
                      />
                    )}
                  </button>
                )
              })}
            </div>

            {/* Desktop Controls */}
            <div className="hidden lg:flex items-center gap-2.5 shrink-0">
              {/* Language Segmented Control */}
              <div
                role="group"
                aria-label="Language"
                className="flex items-center border border-border bg-secondary/70 p-0.5 rounded-md text-xs font-mono font-medium select-none"
              >
                <button
                  type="button"
                  onClick={() => setLanguage('id')}
                  aria-pressed={language === 'id'}
                  aria-label="Switch to Indonesian"
                  className={`px-2.5 py-1 rounded-sm transition-colors ${
                    language === 'id'
                      ? 'bg-background text-foreground shadow-2xs'
                      : 'text-muted-foreground hover:text-foreground'
                  }`}
                >
                  ID
                </button>
                <button
                  type="button"
                  onClick={() => setLanguage('en')}
                  aria-pressed={language === 'en'}
                  aria-label="Switch to English"
                  className={`px-2.5 py-1 rounded-sm transition-colors ${
                    language === 'en'
                      ? 'bg-background text-foreground shadow-2xs'
                      : 'text-muted-foreground hover:text-foreground'
                  }`}
                >
                  EN
                </button>
              </div>

              {/* Theme Toggle */}
              <button
                type="button"
                onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
                className="w-9 h-9 flex items-center justify-center rounded-md border border-border bg-card text-muted-foreground hover:text-foreground hover:border-foreground/30 transition-colors shrink-0"
                aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
              >
                {theme === 'dark' ? (
                  <Sun className="w-4 h-4" aria-hidden="true" />
                ) : (
                  <Moon className="w-4 h-4" aria-hidden="true" />
                )}
              </button>

              {/* CV Link */}
              <Link
                href="/cv"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-primary text-primary-foreground font-medium rounded-md hover:opacity-90 transition-opacity text-xs sm:text-sm shrink-0"
              >
                <Download className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{t.nav.cv}</span>
              </Link>
            </div>

            {/* Mobile & Tablet Controls (44x44px minimum tap targets) */}
            <div className="lg:hidden flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
                className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-md border border-border bg-card text-foreground"
                aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
              >
                {theme === 'dark' ? (
                  <Sun className="w-4 h-4" aria-hidden="true" />
                ) : (
                  <Moon className="w-4 h-4" aria-hidden="true" />
                )}
              </button>
              <button
                type="button"
                onClick={() => setLanguage(language === 'en' ? 'id' : 'en')}
                className="min-w-[44px] min-h-[44px] px-2.5 flex items-center justify-center rounded-md border border-border bg-card text-xs font-mono font-semibold text-foreground"
                aria-label="Toggle language"
              >
                {language === 'en' ? 'EN' : 'ID'}
              </button>
              <button
                type="button"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="min-h-[44px] px-3 flex items-center gap-1.5 rounded-md border border-border bg-card text-foreground text-xs font-medium"
                aria-label="Toggle menu"
                aria-expanded={mobileMenuOpen}
              >
                {mobileMenuOpen ? (
                  <X className="w-4 h-4" aria-hidden="true" />
                ) : (
                  <Menu className="w-4 h-4" aria-hidden="true" />
                )}
                <span>Menu</span>
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.18 }}
              className="lg:hidden border-t border-border bg-background overflow-hidden"
            >
              <div className="px-4 py-4 flex flex-col gap-1">
                {navItems.map((item) => (
                  <button
                    key={item.href}
                    type="button"
                    onClick={() => navigateToSection(item.href)}
                    className={`text-left px-3 min-h-[44px] rounded-md font-medium text-sm transition-colors ${
                      activeSection === item.href
                        ? 'text-primary bg-secondary font-semibold'
                        : 'text-muted-foreground hover:text-foreground hover:bg-secondary/60'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
                <Link
                  href="/cv"
                  onClick={() => setMobileMenuOpen(false)}
                  className="mt-2 w-full min-h-[44px] bg-primary text-primary-foreground font-medium rounded-md text-sm inline-flex items-center justify-center gap-2"
                >
                  <Download className="w-4 h-4" aria-hidden="true" />
                  <span>{t.nav.cv}</span>
                </Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Scroll Progress Hairline */}
        <motion.div
          className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-primary origin-left"
          style={{ scaleX }}
        />
      </nav>
    </header>
  )
}
