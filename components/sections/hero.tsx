'use client'

import { smoothScrollToId } from '@/lib/scroll-utils'

export function Hero() {
  return (
    <section
      id="hero"
      className="pt-28 pb-16 sm:pt-36 sm:pb-24 px-4 sm:px-6 lg:px-8 bg-background"
    >
      <div className="max-w-5xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left: Core Identity */}
          <div className="md:col-span-8 flex flex-col text-left">
            <p className="font-mono text-xs sm:text-sm text-primary font-medium mb-3">
              Software Engineer
            </p>

            <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl text-foreground leading-[1.05] tracking-tight mb-5">
              Qulbi Khutsi Azzumi
            </h1>

            <p className="text-base sm:text-xl text-muted-foreground leading-relaxed mb-8 max-w-xl">
              Building reliable web applications with modern technologies.
            </p>

            <div className="flex flex-wrap gap-3 items-center">
              <button
                type="button"
                onClick={() => smoothScrollToId('projects')}
                className="inline-flex items-center justify-center min-h-[44px] px-6 py-2.5 bg-primary text-primary-foreground font-medium rounded-md hover:opacity-90 transition-opacity text-sm"
              >
                View Projects
              </button>

              <button
                type="button"
                onClick={() => smoothScrollToId('contact')}
                className="inline-flex items-center justify-center min-h-[44px] px-6 py-2.5 border border-foreground/25 bg-card text-foreground font-medium rounded-md hover:border-foreground/50 transition-colors text-sm"
              >
                Contact Me
              </button>
            </div>
          </div>

          {/* Right: Clean Profile Visual */}
          <div className="md:col-span-4 flex md:justify-end">
            <div className="w-48 sm:w-56 md:w-full max-w-[260px] aspect-square rounded-lg overflow-hidden border border-border bg-secondary">
              <img
                src="/profile.jpg"
                alt="Portrait of Qulbi Khutsi Azzumi"
                width={360}
                height={360}
                fetchPriority="high"
                className="w-full h-full object-cover object-top"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
