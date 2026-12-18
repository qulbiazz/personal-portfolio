import Link from 'next/link'
import { ExternalLink, FolderGit2, Globe } from 'lucide-react'

interface FeaturedProjectCard {
  slug: string
  title: string
  description: string
  image?: string
  imageAlt: string
  technologies: string[]
  repoUrl?: string
  liveDemoUrl?: string
}

const featuredProjects: FeaturedProjectCard[] = [
  {
    slug: 'agelens',
    title: 'AgeLens',
    description:
      'Aplikasi web untuk pengelolaan profil anak dan verifikasi usia berbasis kamera yang mengintegrasikan Next.js, REST API Laravel, dan FastAPI.',
    image: '/doc-project/agelens-overview.jpg',
    imageAlt: 'Tampilan beranda AgeLens dan alur verifikasi usia berbasis wajah',
    technologies: ['Next.js', 'TypeScript', 'Laravel', 'FastAPI', 'OpenCV'],
    repoUrl: 'https://github.com/qulbiazz/AgeLens',
  },
  {
    slug: 'lokachara',
    title: 'Lokachara',
    description:
      'Platform pemesanan wisata dengan alur reservasi kuota kursi secara langsung, faktur HTML otomatis, dan dasbor pengelolaan Filament.',
    image: '/doc-project/lokachara-travel.png',
    imageAlt: 'Tampilan platform pemesanan wisata Lokachara',
    technologies: ['Laravel', 'PHP', 'Filament', 'MySQL', 'Tailwind CSS'],
    repoUrl: 'https://github.com/qulbiazz/trip_web',
  },
  {
    slug: 'inlet',
    title: 'InLET',
    description:
      'Website profil laboratorium dan sistem informasi manajemen untuk peminjaman alat, catatan absensi, serta ekspor data.',
    image: '/doc-project/inlet-cover.jpg',
    imageAlt: 'Tampilan website profil laboratorium dan sistem informasi InLET',
    technologies: ['PHP', 'PostgreSQL', 'Tailwind CSS', 'JavaScript'],
    repoUrl: 'https://github.com/qulbiazz/KEL6_PBL_LAB_IS',
  },
  {
    slug: 'hoaxcheck',
    title: 'HoaxCheck Mobile',
    description:
      'Aplikasi mobile Flutter yang terhubung dengan backend NLP Python untuk mengklasifikasikan klaim berita berbahasa Indonesia sebagai indikasi hoaks atau valid.',
    image: '/doc-project/hoaxcheck-mobile.png',
    imageAlt: 'Tampilan aplikasi mobile HoaxCheck untuk beranda, deteksi hoaks, dan riwayat',
    technologies: ['Flutter', 'Dart', 'Python', 'TF-IDF', 'SVM'],
    repoUrl: 'https://github.com/qulbiazz/HoaxCheck',
  },
  {
    slug: 'hoaxcheck-web',
    title: 'HoaxCheck Web (Machine Learning)',
    description:
      'Antarmuka web klasifikasi NLP berbasis TF-IDF, Logistic Regression, dan SVM untuk mengevaluasi keabsahan teks berita berbahasa Indonesia.',
    image: '/doc-project/hoaxcheck-web.jpg',
    imageAlt: 'Tampilan dasbor Studio ML HoaxCheck Web dan panel inferensi langsung',
    technologies: ['Python', 'Scikit-learn', 'TF-IDF', 'Logistic Regression', 'SVM'],
    repoUrl: 'https://github.com/M-Aqilaz/HoaxCheckML',
  },
  {
    slug: 'siakad-automated-testing',
    title: 'SIAKAD Automated Testing',
    description:
      'Rangkaian pengujian otomatis lintas browser menggunakan Playwright dan TypeScript untuk memverifikasi ketersediaan portal dan tautan navigasi.',
    image: '/qa-evidence/siakad-cover.png',
    imageAlt: 'Tampilan portal SIAKAD Politeknik Negeri Malang yang diuji dengan Playwright',
    technologies: ['Playwright', 'TypeScript', 'Automated Testing'],
    repoUrl: 'https://github.com/qulbiazz/playwright-siakad',
  },
]

export function FeaturedProjects() {
  return (
    <section
      id="projects"
      className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 bg-background border-t border-border scroll-mt-20"
    >
      <div className="max-w-5xl mx-auto space-y-10">
        <div className="space-y-1.5">
          <p className="font-mono text-xs text-muted-foreground">03 / Proyek Unggulan</p>
          <h2 className="font-heading text-3xl sm:text-4xl tracking-tight text-foreground">
            Karya <span className="italic text-primary">Pilihan</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {featuredProjects.map((project) => (
            <article
              key={project.slug}
              className="flex flex-col rounded-lg border border-border bg-card overflow-hidden"
            >
              {/* Consistent 16:10 Project Screenshot (uncropped) */}
              <div className="aspect-[16/10] w-full overflow-hidden border-b border-border bg-secondary/40 flex items-center justify-center">
                {project.image ? (
                  <img
                    src={project.image}
                    alt={project.imageAlt}
                    width={800}
                    height={500}
                    className="w-full h-full object-contain"
                  />
                ) : (
                  <span className="font-mono text-xs text-muted-foreground px-4 text-center">
                    Tangkapan layar belum tersedia ({project.title})
                  </span>
                )}
              </div>

              {/* Card Body */}
              <div className="p-6 flex flex-col flex-grow justify-between gap-5">
                <div className="space-y-3">
                  <h3 className="font-heading text-2xl text-foreground tracking-tight">
                    {project.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="text-xs font-mono px-2 py-0.5 rounded-sm bg-secondary text-foreground border border-border"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Actions */}
                <div className="flex flex-wrap items-center gap-2 pt-3 border-t border-border/70">
                  {project.liveDemoUrl && (
                    <a
                      href={project.liveDemoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 min-h-[44px] px-3.5 py-2 rounded-md bg-primary text-primary-foreground text-xs font-medium hover:opacity-90 transition-opacity"
                    >
                      <Globe className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Demo Langsung</span>
                    </a>
                  )}
                  {project.repoUrl && (
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 min-h-[44px] px-3.5 py-2 rounded-md border border-border bg-background text-foreground text-xs font-medium hover:border-foreground/40 transition-colors"
                    >
                      <FolderGit2 className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Kode Sumber</span>
                      <ExternalLink className="w-3 h-3 text-muted-foreground" aria-hidden="true" />
                    </a>
                  )}
                  <Link
                    href={`/projects/${project.slug}`}
                    className="inline-flex items-center min-h-[44px] px-3.5 py-2 rounded-md bg-primary text-primary-foreground text-xs font-medium hover:opacity-90 transition-opacity ml-auto"
                  >
                    Studi Kasus
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
