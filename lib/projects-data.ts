import type { Language } from './translations'
import type { QAProject } from './qa-data'
import { getQAProjects, getQAProjectBySlug } from './qa-data'

export interface FrontendProject {
  slug: string
  order: string
  title: string
  tagline: string
  category: 'Frontend Development'
  role: string
  period: string
  thumbnail: string
  overview: string
  problemStatement: string
  solution: string
  technologyStack: string[]
  mainFeatures: string[]
  uiScreenshots: {
    src: string
    caption: string
  }[]
  personalContribution: string[]
  repoUrl: string
  liveDemoUrl?: string
  liveDemoNote: string
}

const frontendProjectsEn: FrontendProject[] = [
  {
    slug: 'lokachara-frontend',
    order: 'FRONTEND 01',
    title: 'Lokachara',
    tagline:
      'Responsive web interface and multi-step tourism booking experience integrated with a Laravel 12 & Filament v4 backend.',
    category: 'Frontend Development',
    role: 'Project Manager & Frontend Contributor',
    period: '2026 · Semester 4 PBL',
    thumbnail: '/doc-project/lokachara-travel.png',
    overview:
      'Lokachara is a web-based tourism travel booking and management platform for East Java destinations (Gunung Bromo, Kawah Ijen, Tumpak Sewu, Gili Ketapang). The frontend delivers an accessible public catalog, real-time seat availability display, guest checkout reservation form, and downloadable HTML booking invoices.',
    problemStatement:
      'Local travel agencies previously handled tour inquiries and reservations manually over chat, leading to slow response times, unclear itinerary details, and frequent scheduling errors around remaining seat quotas.',
    solution:
      'Implemented a responsive web interface using Blade templates and Tailwind CSS connected to Laravel controllers and MySQL, allowing travelers to inspect live seat counts, fill conditional booking forms, and receive instant digital invoices.',
    technologyStack: [
      'HTML5',
      'CSS3',
      'Tailwind CSS',
      'JavaScript',
      'Laravel 12 (Blade)',
      'Filament v4',
      'MySQL',
      'Vite',
    ],
    mainFeatures: [
      'Responsive destination catalog and detail pages (/destinasi/{id}) with day-by-day itineraries and pricing.',
      'Real-time departure schedule and remaining seat availability indicators before reservation.',
      'Interactive guest checkout form (/booking/{jadwal}) with dynamic participant member fields, conditional Gunung Bromo pickup address validation, and promo code support.',
      'Automated HTML invoice view & download (/bookings/{booking}/invoice) plus simulated payment confirmation flow.',
    ],
    uiScreenshots: [
      {
        src: '/doc-project/lokachara-travel.png',
        caption: 'Lokachara landing page hero, navigation bar, and East Java destination catalog.',
      },
    ],
    personalContribution: [
      'Implemented and refined frontend UI components including the navbar logo, destination cards, hero layout, and auto-sliding testimonial section (commits f11db4b, 9a08fed, fde1e9f).',
      'Fixed responsive UI layout inconsistencies detected on narrower smartphone screens during testing.',
      'Coordinated project milestones, SKPL documentation, and integration alignment between frontend views and Laravel backend controllers.',
    ],
    repoUrl: 'https://github.com/qulbiazz/trip_web',
    liveDemoNote:
      'Academic PBL project run locally via Laragon; no public live deployment URL is hosted.',
  },
  {
    slug: 'agelens-frontend',
    order: 'FRONTEND 02',
    title: 'AgeLens',
    tagline:
      'Next.js & React frontend with parent/child dashboards, authentication flows, and camera-based age verification integrated with Laravel & FastAPI.',
    category: 'Frontend Development',
    role: 'Frontend & ML Integration Contributor',
    period: '2026 · Semester 5',
    thumbnail: '/doc-project/agelens-overview.jpg',
    overview:
      'AgeLens is a multi-role web application built with Next.js 16, React 19, and Tailwind CSS that enables parents to configure child content access limits and verify child mode access using live camera or photo upload age estimation.',
    problemStatement:
      'Existing content platforms rely heavily on self-declared birthdates or static profiles, making it difficult for parents to enforce age-appropriate film/content boundaries dynamically.',
    solution:
      'Built a decoupled Next.js App Router frontend communicating with a Laravel 13 REST API and a Python FastAPI ML service, featuring role-separated routes for Parent Mode, Child Mode, Admin ML Analytics, and interactive webcam verification.',
    technologyStack: [
      'React 19',
      'Next.js 16',
      'TypeScript',
      'Tailwind CSS',
      'Zustand',
      'MediaPipe Tasks Vision',
      'Laravel 13 REST API',
      'FastAPI (Python)',
    ],
    mainFeatures: [
      'Authentication interfaces (/login, /register) with session/CSRF handling and Google OAuth support.',
      'Parent Dashboard (/parents/dashboard, /parents/profil-anak, /parents/pengaturan-orang-tua) to manage child profiles and maximum age-category access boundaries.',
      'Child Mode & Camera Age Estimation (/child/estimasi-usia, /profile) using MediaPipe face detection and live capture upload.',
      'Protected Film Catalog (/films, /child/tontonan) filtered server-side by effective_access and Admin ML Analytics dashboard (/admin/dashboard).',
    ],
    uiScreenshots: [
      {
        src: '/doc-project/agelens-overview.jpg',
        caption: 'AgeLens system pipeline: facial capture, feature extraction, and age-based content policy filtering.',
      },
    ],
    personalContribution: [
      'Implemented login & registration frontend flows and integrated authentication API services (PR #9).',
      'Configured frontend dependencies, camera verification UI pipeline, and verified photo preview with multi-face validation guards (commits 77ebe06, fa49efb, bae45a8).',
      'Built protected TMDB film catalog integration with trailer preview and Admin ML visualization charts (commits 2d65352, aefa99a).',
    ],
    repoUrl: 'https://github.com/qulbiazz/AgeLens',
    liveDemoNote:
      'Academic capstone project run locally across Next.js, Laravel, and FastAPI services; no public live deployment URL is hosted.',
  },
  {
    slug: 'inlet-frontend',
    order: 'FRONTEND 03',
    title: 'InLET',
    tagline:
      'Public research showcase portal and internal admin CMS interface for POLINEMA Information and Learning Engineering Technology Lab.',
    category: 'Frontend Development',
    role: 'Project Manager & Frontend Styling Contributor',
    period: '2025 · Semester 3 PBL',
    thumbnail: '/doc-project/inlet-profile.png',
    overview:
      'InLET POLINEMA is a web-based laboratory information system built with PHP, Tailwind CSS, and PostgreSQL. It pairs a public-facing research showcase portal with an authenticated backoffice admin dashboard for managing lab assets, attendance, and publications.',
    problemStatement:
      'The Information and Learning Engineering Technology (InLET) Laboratory lacked a centralized digital portal to publish research outputs, display lab facilities, and manage student attendance or equipment borrowing.',
    solution:
      'Developed a clean multi-page web interface with modular PHP layout partials (header, navbar, footer), Tailwind CSS styling, responsive card grids, and interactive AJAX forms connected to a PostgreSQL database.',
    technologyStack: [
      'HTML5',
      'CSS3',
      'Tailwind CSS',
      'JavaScript (AJAX)',
      'PHP',
      'PostgreSQL (PDO)',
      'PhpSpreadsheet',
    ],
    mainFeatures: [
      'Responsive public portal showcasing lab profile, research activities, products, team directory, news, and gallery.',
      'Reusable navigation components (navbar, footer, image optimizer helper) and interactive equipment/room availability checks.',
      'Admin backoffice dashboard for CRUD management of carousel banners, research entries, attendance logs, and spreadsheet exports.',
    ],
    uiScreenshots: [
      {
        src: '/doc-project/inlet-profile.png',
        caption: 'InLET POLINEMA public landing page, navigation bar, news, gallery, and research activities grid.',
      },
      {
        src: '/doc-project/inlet-dasboard.png',
        caption: 'InLET internal admin dashboard for equipment borrowing, attendance logs, and banner management.',
      },
    ],
    personalContribution: [
      'Contributed frontend styling, export-to-spreadsheet UI/styling features, and image optimizer helper integration (commits 6e01c68, 6254d76, cce0713).',
      'Managed Work Breakdown Structure (WBS), sprint coordination, and cross-device UI & Black Box bug fixing verification.',
    ],
    repoUrl: 'https://github.com/qulbiazz/KEL6_PBL_LAB_IS',
    liveDemoNote:
      'Academic PBL project built for local/campus hosting; no public live URL is active.',
  },
]

const frontendProjectsId: FrontendProject[] = [
  {
    ...frontendProjectsEn[0],
    role: 'Project Manager & Kontributor Frontend',
    tagline:
      'Antarmuka web responsif dan alur pemesanan wisata bertahap yang terintegrasi dengan backend Laravel 12 & Filament v4.',
    overview:
      'Lokachara adalah platform sistem informasi pemesanan dan manajemen travel wisata Jawa Timur (Gunung Bromo, Kawah Ijen, Tumpak Sewu, Gili Ketapang). Sisi frontend menyajikan katalog destinasi publik, indikator sisa kursi real-time, formulir guest checkout, serta invoice HTML yang dapat diunduh.',
    problemStatement:
      'Agen travel lokal sebelumnya mengelola pemesanan secara manual lewat aplikasi pesan singkat, sehingga respons lambat, detail itinerary kurang terstruktur, dan rentan kesalahan pencatatan kuota kursi.',
    solution:
      'Membangun antarmuka web responsif menggunakan template Blade dan Tailwind CSS yang terhubung dengan controller Laravel dan MySQL agar wisatawan dapat melihat ketersediaan kursi secara langsung dan menerima invoice digital.',
    mainFeatures: [
      'Katalog destinasi responsif dan halaman detail (/destinasi/{id}) lengkap dengan itinerary dan harga.',
      'Penampil jadwal keberangkatan dan sisa kursi secara real-time sebelum pemesanan.',
      'Formulir guest checkout (/booking/{jadwal}) dengan input anggota dinamis, validasi alamat jemput khusus Gunung Bromo, dan kode promo.',
      'Halaman invoice HTML yang dapat diunduh (/bookings/{booking}/invoice) dan simulasi konfirmasi pembayaran.',
    ],
    uiScreenshots: [
      {
        src: '/doc-project/lokachara-travel.png',
        caption: 'Halaman utama, navbar, dan katalog destinasi wisata Lokachara.',
      },
    ],
    personalContribution: [
      'Mengimplementasikan dan menyempurnakan komponen UI frontend termasuk logo navbar, kartu destinasi, hero layout, dan auto-slide testimoni (commit f11db4b, 9a08fed, fde1e9f).',
      'Memperbaiki ketidaksesuaian tata letak responsif pada layar smartphone yang ditemukan saat pengujian.',
      'Mengoordinasikan milestone proyek, dokumen SKPL, dan keselarasan integrasi antara view frontend dan controller Laravel.',
    ],
    liveDemoNote:
      'Proyek PBL akademik yang dijalankan di server lokal Laragon; tidak ada URL live demo publik.',
  },
  {
    ...frontendProjectsEn[1],
    role: 'Kontributor Frontend & Integrasi ML',
    tagline:
      'Frontend Next.js & React dengan dasbor orang tua/anak, alur autentikasi, serta verifikasi usia kamera yang terintegrasi dengan Laravel & FastAPI.',
    overview:
      'AgeLens adalah aplikasi web multi-peran berbasis Next.js 16, React 19, dan Tailwind CSS yang membantu orang tua mengatur batas akses konten anak dan memverifikasi akses mode anak melalui estimasi usia wajah berbasis kamera atau unggah foto.',
    problemStatement:
      'Platform konten konvensional umumnya hanya mengandalkan input tanggal lahir statis sehingga orang tua kesulitan membatasi akses tontonan sesuai kategori usia secara dinamis.',
    solution:
      'Mengembangkan frontend Next.js App Router yang terhubung dengan REST API Laravel 13 dan layanan ML Python FastAPI, lengkap dengan pemisahan rute Parent Mode, Child Mode, Admin ML Analytics, serta verifikasi kamera.',
    mainFeatures: [
      'Antarmuka autentikasi (/login, /register) dengan pengelolaan sesi/CSRF dan dukungan Google OAuth.',
      'Dasbor Orang Tua (/parents/dashboard, /parents/profil-anak, /parents/pengaturan-orang-tua) untuk mengelola profil anak dan batas kategori usia.',
      'Mode Anak & Estimasi Usia Kamera (/child/estimasi-usia, /profile) menggunakan deteksi wajah MediaPipe dan unggah tangkapan kamera.',
      'Katalog Film Terproteksi (/films, /child/tontonan) yang difilter di sisi server berdasarkan effective_access serta dasbor Admin ML Analytics.',
    ],
    uiScreenshots: [
      {
        src: '/doc-project/agelens-overview.jpg',
        caption: 'Alur sistem AgeLens: pemindaian wajah, ekstraksi fitur, dan penyaringan konten berbasis kategori usia.',
      },
    ],
    personalContribution: [
      'Mengimplementasikan antarmuka login & registrasi serta menghubungkan service API autentikasi (PR #9).',
      'Mengonfigurasi dependensi frontend, pipeline UI verifikasi kamera, pratinjau foto terverifikasi, serta validasi multi-wajah (commit 77ebe06, fa49efb, bae45a8).',
      'Membangun integrasi katalog film TMDB terproteksi dengan pratinjau trailer dan visualisasi analitik ML pada dasbor admin (commit 2d65352, aefa99a).',
    ],
    liveDemoNote:
      'Proyek tugas akhir akademik yang dijalankan secara lokal pada layanan Next.js, Laravel, dan FastAPI; belum di-deploy ke domain publik.',
  },
  {
    ...frontendProjectsEn[2],
    role: 'Project Manager & Kontributor Frontend Styling',
    tagline:
      'Portal etalase riset publik dan dasbor CMS internal untuk Laboratorium InLET Politeknik Negeri Malang.',
    overview:
      'InLET POLINEMA adalah sistem informasi laboratorium berbasis web menggunakan PHP, Tailwind CSS, dan PostgreSQL yang memadukan portal etalase riset publik dengan dasbor admin backoffice untuk pengelolaan aset, presensi, dan publikasi.',
    problemStatement:
      'Laboratorium Information and Learning Engineering Technology (InLET) membutuhkan portal terpusat untuk mempublikasikan karya riset, profil tim, fasilitas lab, serta mendigitalkan peminjaman alat dan presensi.',
    solution:
      'Membangun antarmuka web multi-halaman dengan komponen layout PHP modular (header, navbar, footer), Tailwind CSS, grid kartu responsif, serta formulir AJAX yang terhubung ke basis data PostgreSQL.',
    mainFeatures: [
      'Portal publik responsif untuk profil lab, aktivitas riset, katalog produk, daftar tim, berita, dan galeri.',
      'Komponen navigasi terstruktur (navbar, footer, image optimizer helper) serta pengecekan ketersediaan alat dan ruang via AJAX.',
      'Dasbor backoffice admin untuk CRUD banner carousel, portofolio riset, log presensi mahasiswa, dan ekspor spreadsheet.',
    ],
    uiScreenshots: [
      {
        src: '/doc-project/inlet-profile.png',
        caption: 'Halaman utama publik, navigasi, berita, galeri, dan aktivitas riset Lab InLET POLINEMA.',
      },
      {
        src: '/doc-project/inlet-dasboard.png',
        caption: 'Dasbor admin internal InLET untuk pengelolaan peminjaman alat, presensi, dan banner.',
      },
    ],
    personalContribution: [
      'Berkontribusi pada styling frontend, fitur ekspor spreadsheet, serta integrasi image optimizer helper (commit 6e01c68, 6254d76, cce0713).',
      'Mengelola Work Breakdown Structure (WBS), koordinasi sprint tim, serta verifikasi perbaikan bug UI dan Black Box testing.',
    ],
    liveDemoNote:
      'Proyek PBL akademik untuk lingkungan lokal/kampus; tidak ada URL live demo publik yang aktif.',
  },
]

export function getFrontendProjects(lang: Language): FrontendProject[] {
  return lang === 'id' ? frontendProjectsId : frontendProjectsEn
}

export function getFrontendProjectBySlug(
  slug: string,
  lang: Language
): FrontendProject | undefined {
  return getFrontendProjects(lang).find((p) => p.slug === slug)
}

export type UnifiedProject =
  | { kind: 'frontend'; data: FrontendProject }
  | { kind: 'qa'; data: QAProject }

export function getAllProjectSlugs(): string[] {
  return [
    ...frontendProjectsEn.map((p) => p.slug),
    ...getQAProjects('en').map((p) => p.slug),
  ]
}

export function getProjectBySlug(
  slug: string,
  lang: Language
): UnifiedProject | undefined {
  const fe = getFrontendProjectBySlug(slug, lang)
  if (fe) return { kind: 'frontend', data: fe }

  const qa = getQAProjectBySlug(slug, lang)
  if (qa) return { kind: 'qa', data: qa }

  return undefined
}
