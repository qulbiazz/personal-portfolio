'use client'

import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion'
import { useState, useEffect } from 'react'
import { usePathname, useRouter } from 'next/navigation'
import { smoothScrollToId } from '@/lib/scroll-utils'
import { usePortfolioContext } from '@/components/ui/portfolio-context'
import { Sun, Moon, Menu, X } from 'lucide-react'
import Image from 'next/image'

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('hero')

  const pathname = usePathname()
  const router = useRouter()
  const isHome = pathname === '/'

  const { language, setLanguage, theme, setTheme, t } = usePortfolioContext()

  const navItems: { label: string; href: string; isRoute?: boolean }[] = [
    { label: t.nav.about, href: 'about' },
    { label: t.nav.skills, href: 'skills' },
    { label: t.nav.projects, href: 'projects' },
    { label: t.nav.experience, href: 'experience' },
    { label: t.nav.achievements, href: 'achievements' },
    { label: t.nav.cv, href: '/cv', isRoute: true },
    { label: t.nav.contact, href: 'contact' },
  ]

  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  })

  const navigateToSection = (id: string, isRoute?: boolean) => {
    if (isRoute) {
      router.push(id)
      setMobileMenuOpen(false)
      return
    }
    if (isHome) {
      smoothScrollToId(id)
    } else {
      router.push(id === 'hero' ? '/' : `/#${id}`)
    }
    setMobileMenuOpen(false)
  }

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)

      if (!isHome) {
        if (pathname.startsWith('/projects/')) {
          setActiveSection('projects')
        } else if (pathname === '/cv') {
          setActiveSection('/cv')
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

    window.addEventListener('scroll', handleScroll)

    const sections = ['about', 'skills', 'projects', 'experience', 'achievements', 'contact']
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
      <motion.nav
        initial={{ opacity: 0, y: -16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: 'easeOut' }}
        aria-label="Primary Navigation"
        className={`fixed top-0 w-full z-50 transition-all duration-300 ${
          scrolled || !isHome
            ? 'backdrop-blur-xl bg-background/85 border-b border-border shadow-xs'
            : 'bg-transparent'
        }`}
      >
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Brand */}
            <button
              type="button"
              onClick={() => navigateToSection('hero')}
              className="flex items-center gap-2.5 cursor-pointer group shrink-0"
            >
              <Image
                src="/navbar-logo.png"
                alt="Qulbi Logo"
                width={34}
                height={34}
                className="h-8 w-8 object-contain rounded-lg"
              />
              <span
                className="hidden sm:block font-bold text-base text-foreground group-hover:text-primary transition-colors"
                style={{ fontFamily: 'var(--font-instrument-serif)', fontStyle: 'italic' }}
              >
                Qulbi.dev
              </span>
            </button>

            {/* Desktop Nav Links */}
            <div className="hidden lg:flex items-center gap-1">
              {navItems.map((item) => (
                <button
                  key={item.href}
                  type="button"
                  onClick={() => navigateToSection(item.href, item.isRoute)}
                  className={`relative px-3 py-2 text-sm font-medium rounded-lg transition-colors cursor-pointer whitespace-nowrap ${
                    activeSection === item.href
                      ? 'text-primary'
                      : 'text-muted-foreground hover:text-foreground'
                  }`}
                >
                  {item.label}
                  {activeSection === item.href && (
                    <motion.div
                      layoutId="nav-active"
                      className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-primary"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                </button>
              ))}
            </div>

            {/* Desktop Controls */}
            <div className="hidden lg:flex items-center gap-2 shrink-0">
              {/* Language Toggle */}
              <div className="relative flex items-center bg-muted border border-border p-1 rounded-full text-[11px] font-semibold select-none h-8 shrink-0">
                <button
                  type="button"
                  onClick={() => setLanguage('id')}
                  className={`relative w-8 h-6 flex items-center justify-center rounded-full transition-colors cursor-pointer ${
                    language === 'id'
                      ? 'text-primary-foreground'
                      : 'text-muted-foreground hover:text-foreground'
                  }`}
                  aria-label="Switch to Indonesian"
                >
                  {language === 'id' && (
                    <motion.div
                      layoutId="active-language"
                      className="absolute inset-0 bg-primary rounded-full shadow-xs"
                      transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                    />
                  )}
                  <span className="relative z-10">ID</span>
                </button>
                <button
                  type="button"
                  onClick={() => setLanguage('en')}
                  className={`relative w-8 h-6 flex items-center justify-center rounded-full transition-colors cursor-pointer ${
                    language === 'en'
                      ? 'text-primary-foreground'
                      : 'text-muted-foreground hover:text-foreground'
                  }`}
                  aria-label="Switch to English"
                >
                  {language === 'en' && (
                    <motion.div
                      layoutId="active-language"
                      className="absolute inset-0 bg-primary rounded-full shadow-xs"
                      transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                    />
                  )}
                  <span className="relative z-10">EN</span>
                </button>
              </div>

              {/* Theme Toggle */}
              <button
                type="button"
                onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
                className="w-8 h-8 flex items-center justify-center rounded-full bg-muted border border-border text-muted-foreground hover:text-foreground hover:border-primary/40 transition-colors cursor-pointer shrink-0"
                aria-label="Toggle theme"
              >
                {theme === 'dark' ? <Sun className="w-3.5 h-3.5" /> : <Moon className="w-3.5 h-3.5" />}
              </button>

              {/* CTA */}
              <button
                type="button"
                onClick={() => navigateToSection('contact')}
                className="px-4 py-2 bg-foreground text-background font-semibold rounded-full hover:opacity-85 transition-opacity cursor-pointer text-xs lg:text-sm shrink-0"
              >
                {t.nav.cta}
              </button>
            </div>

            {/* Mobile & Tablet Controls */}
            <div className="lg:hidden flex items-center gap-2">
              <button
                type="button"
                onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
                className="w-8 h-8 flex items-center justify-center rounded-full bg-muted border border-border text-muted-foreground cursor-pointer"
                aria-label="Toggle theme"
              >
                {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
              </button>
              <button
                type="button"
                onClick={() => setLanguage(language === 'en' ? 'id' : 'en')}
                className="h-8 px-2.5 flex items-center justify-center rounded-full bg-muted border border-border text-[11px] font-semibold text-foreground cursor-pointer"
                aria-label="Toggle language"
              >
                {language === 'en' ? 'EN' : 'ID'}
              </button>
              <button
                type="button"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="text-foreground p-1 cursor-pointer"
                aria-label="Toggle menu"
                aria-expanded={mobileMenuOpen}
              >
                {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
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
              transition={{ duration: 0.2 }}
              className="lg:hidden border-t border-border bg-background/95 backdrop-blur-xl overflow-hidden"
            >
              <div className="px-4 py-4 flex flex-col gap-1">
                {navItems.map((item) => (
                  <button
                    key={item.href}
                    type="button"
                    onClick={() => navigateToSection(item.href, item.isRoute)}
                    className={`text-left px-4 py-3 rounded-xl font-medium transition-colors cursor-pointer ${
                      activeSection === item.href
                        ? 'text-primary bg-primary/5'
                        : 'text-muted-foreground hover:text-foreground hover:bg-muted'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
                <button
                  type="button"
                  onClick={() => navigateToSection('contact')}
                  className="mt-3 w-full py-3 bg-foreground text-background font-semibold rounded-xl text-center cursor-pointer"
                >
                  {t.nav.cta}
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Scroll Progress Bar */}
        <motion.div
          className="absolute bottom-0 left-0 right-0 h-[2px] bg-primary origin-left"
          style={{ scaleX }}
        />
      </motion.nav>
    </header>
  )
}
