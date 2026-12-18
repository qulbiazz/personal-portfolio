export function About() {
  return (
    <section
      id="about"
      className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 bg-background border-t border-border"
    >
      <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8 items-baseline">
        <div className="md:col-span-4 space-y-1.5">
          <p className="font-mono text-xs text-muted-foreground">01 / About</p>
          <h2 className="font-heading text-3xl sm:text-4xl tracking-tight text-foreground">
            Engineering <span className="italic text-primary">Focus</span>
          </h2>
        </div>

        <div className="md:col-span-8">
          <p className="text-base sm:text-lg text-muted-foreground leading-relaxed">
            I am an Informatics Engineering student at Politeknik Negeri Malang focused on
            full-stack web development, REST APIs, and relational database design. I build
            practical, maintainable software systems and validate application reliability
            through structured automated and manual testing.
          </p>
        </div>
      </div>
    </section>
  )
}
