export function About() {
  return (
    <section
      id="about"
      className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 bg-background border-t border-border"
    >
      <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8 items-baseline">
        <div className="md:col-span-4 space-y-1.5">
          <p className="font-mono text-xs text-muted-foreground">01 / Tentang</p>
          <h2 className="font-heading text-3xl sm:text-4xl tracking-tight text-foreground">
            Fokus <span className="italic text-primary">Rekayasa</span>
          </h2>
        </div>

        <div className="md:col-span-8">
          <p className="text-base sm:text-lg text-muted-foreground leading-relaxed">
            Saya mahasiswa Teknik Informatika di Politeknik Negeri Malang yang berfokus pada
            pengembangan web full-stack, REST API, dan perancangan basis data relasional. Saya
            membangun sistem perangkat lunak yang praktis dan mudah dipelihara serta memvalidasi
            keandalannya melalui pengujian otomatis dan manual yang terstruktur.
          </p>
        </div>
      </div>
    </section>
  )
}
