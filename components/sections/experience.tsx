interface ExperienceItem {
  role: string
  organization: string
  period: string
  bullets: [string, string]
}

const engineeringExperiences: ExperienceItem[] = [
  {
    role: 'Kontributor Full-Stack & Integrasi ML (AgeLens)',
    organization: 'Politeknik Negeri Malang',
    period: '2026',
    bullets: [
      'Mengimplementasikan alur autentikasi, antarmuka verifikasi wajah berbasis kamera, dan integrasi katalog konten terproteksi.',
      'Menghubungkan frontend Next.js, REST API Laravel 13, dan endpoint inferensi FastAPI dengan pemeriksaan akses di sisi server.',
    ],
  },
  {
    role: 'Pengembang Mobile & Machine Learning (HoaxCheck)',
    organization: 'Politeknik Negeri Malang',
    period: '2025 - 2026',
    bullets: [
      'Mengimplementasikan prapemrosesan teks bahasa Indonesia, vektorisasi TF-IDF, serta model Logistic Regression dan SVM di Python.',
      'Membangun antarmuka mobile Flutter dan integrasi web ML untuk mengirim klaim teks serta menampilkan hasil klasifikasi.',
    ],
  },
  {
    role: 'Project Manager & Kontributor Full-Stack (Lokachara)',
    organization: 'Politeknik Negeri Malang',
    period: '2025 - 2026',
    bullets: [
      'Membangun tampilan Blade dan Tailwind CSS yang terhubung ke controller Laravel serta logika kuota kursi di MySQL.',
      'Menjalankan pengujian fungsional Black Box sesuai spesifikasi sistem dan memverifikasi kasus batas dengan PHPUnit.',
    ],
  },
  {
    role: 'Project Manager & Kontributor Full-Stack (InLET)',
    organization: 'Politeknik Negeri Malang',
    period: '2025',
    bullets: [
      'Mengembangkan modul portal publik, pengecekan ketersediaan alat via AJAX, alur peminjaman, dan ekspor spreadsheet.',
      'Mengoordinasikan tugas sprint tim serta memverifikasi integrasi kueri PostgreSQL dan perbaikan bug.',
    ],
  },
  {
    role: 'Peneliti Mahasiswa QA Automation (SIAKAD)',
    organization: 'Politeknik Negeri Malang',
    period: '2026',
    bullets: [
      'Menulis pengujian otomatis lintas browser menggunakan Playwright dan TypeScript pada Chromium, Firefox, dan WebKit.',
      'Mendokumentasikan hasil eksekusi (7/9 browser runs lulus) dan cacat locator lintas browser yang dapat direproduksi.',
    ],
  },
]

export function Experience() {
  return (
    <section
      id="experience"
      className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 bg-secondary/45 border-t border-border"
    >
      <div className="max-w-5xl mx-auto space-y-10">
        <div className="space-y-1.5">
          <p className="font-mono text-xs text-muted-foreground">04 / Pengalaman</p>
          <h2 className="font-heading text-3xl sm:text-4xl tracking-tight text-foreground">
            Linimasa <span className="italic text-primary">Pengalaman</span>
          </h2>
        </div>

        <ol className="divide-y divide-border border-y border-border">
          {engineeringExperiences.map((exp) => (
            <li
              key={exp.role}
              className="py-6 grid grid-cols-1 md:grid-cols-12 gap-4 items-start"
            >
              <div className="md:col-span-4 space-y-1">
                <p className="font-mono text-xs text-primary font-medium">{exp.period}</p>
                <p className="font-mono text-xs text-muted-foreground">{exp.organization}</p>
              </div>

              <div className="md:col-span-8 space-y-2.5">
                <h3 className="text-base sm:text-lg font-semibold text-foreground leading-snug">
                  {exp.role}
                </h3>
                <ul className="space-y-1.5">
                  {exp.bullets.map((bullet, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2.5 text-sm text-muted-foreground leading-relaxed"
                    >
                      <span className="text-primary font-mono text-xs mt-1">-</span>
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
