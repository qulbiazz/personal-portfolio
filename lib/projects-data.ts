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

export interface UIUXProject {
  slug: string
  order: string
  title: string
  tagline: string
  category: 'UI/UX Design'
  role: string
  thumbnail: string
  description: string
  features: string[]
  designThinking: {
    empathize: string
    define: string
    ideate: string
    prototype: string
    test: string
  }
  userFlow: string[]
  wireframe: string
  tags: string[]
}

const uiuxProjectsEn: UIUXProject[] = [
  {
    slug: 'get-project-uiux',
    order: 'UI/UX 01',
    title: 'GET Project',
    tagline:
      'Web-based collaborative project management platform designed with Design Thinking, modular Kanban wireframes, and accessible UI systems.',
    category: 'UI/UX Design',
    role: 'UI/UX Engineer',
    thumbnail: '/doc-project/get-project.png',
    description:
      'Web-based collaborative project management platform. Served as UI/UX Engineer applying Design Thinking to design intuitive user flows, modular wireframes, and modern interfaces.',
    features: [
      'End-to-end Design Thinking approach addressing remote team sprint friction.',
      'Modular Kanban board with drag-and-drop task workflow and real-time status cues.',
      'Comprehensive design system with atomic components, typography scale, and accessible contrast.',
    ],
    designThinking: {
      empathize:
        'Conducted interviews and user observations with student developers regarding common frictions in tracking collaborative sprint deliverables.',
      define:
        'Identified core pain points: overly complex existing management interfaces and lack of intuitive sprint progress visualization.',
      ideate:
        'Brainstormed a streamlined Kanban board solution featuring role-based task delegation and clear deadline visual cues.',
      prototype:
        'Constructed low-fidelity sketches into a high-fidelity interactive Figma prototype featuring intuitive drag-and-drop task movements.',
      test:
        'Executed cognitive walkthrough usability tests to ensure team members could create, assign, and update task statuses without confusion.',
    },
    userFlow: [
      'User Authentication & Login',
      'Navigate to Project Overview Dashboard & Team Workspace',
      'Create or Select Task on the Kanban Board (To-Do, In Progress, Done)',
      'Assign Team Members, Priorities, and Target Deadlines',
      'Update Task Status & Review Real-time Progress',
    ],
    wireframe:
      'Began with Low-Fidelity (Lo-Fi) wireframes to establish sidebar navigation hierarchy and a responsive 3-column board grid. Translated into clean High-Fidelity (Hi-Fi) mockups with modern typography scales and intuitive status indicator contrast.',
    tags: ['UI/UX', 'Figma', 'Web Design', 'Design System'],
  },
  {
    slug: 'sims-sman-1-dampit-uiux',
    order: 'UI/UX 02',
    title: 'SIMS SMAN 1 Dampit',
    tagline:
      'School management information system UI/UX featuring multi-role academic workflows, grade entry forms, and dashboard wireframes.',
    category: 'UI/UX Design',
    role: 'UI/UX Engineer',
    thumbnail: '/doc-project/sims-dampit.png',
    description:
      'School management information system. Served as UI/UX Engineer designing structured academic user flows, dashboard wireframes, and user-friendly layouts.',
    features: [
      'Role-based academic data workflows customized for teachers, administrative staff, and students.',
      'Quick-access grade entry modules and automated student attendance tracking.',
      'Clean dashboard interface optimized for desktop and tablet school workstations.',
    ],
    designThinking: {
      empathize:
        'Observed administrative workflows of teachers, administrative staff, and parents handling grades and attendance records.',
      define:
        'Defined key issues: manual spreadsheet entries were error-prone, grade searching was tedious, and interfaces lacked standardization.',
      ideate:
        'Designed a multi-role information architecture (Admin, Teacher, Student) featuring summary dashboards and easily filterable data tables.',
      prototype:
        'Developed wireframes and interactive high-fidelity prototypes in Figma optimized for school laptops and tablet devices.',
      test:
        'Conducted user evaluation sessions with teachers to test bulk grade submission and automated report card export workflows.',
    },
    userFlow: [
      'Role-Based Portal Login (Admin / Teacher / Student)',
      'Access Main Dashboard (Class Statistics & Academic Schedule)',
      'Select Management Module (Attendance, Grade Entry, Student Records)',
      'Enter or Update Academic Records with Auto-Validation',
      'Export and Download Digital Report Summaries',
    ],
    wireframe:
      'Constructed modular wireframes emphasizing data table readability, intuitive pagination, and accessible form layouts designed to prevent input fatigue and errors.',
    tags: ['UI/UX', 'Figma', 'Dashboard', 'System Design'],
  },
  {
    slug: 'flexwork-uiux',
    order: 'UI/UX 03',
    title: 'FlexWork',
    tagline:
      'Mobile job search app UI/UX crafted around one-handed thumb ergonomics, 1-Tap Quick Apply, and application status tracking.',
    category: 'UI/UX Design',
    role: 'UI/UX Engineer',
    thumbnail: '/doc-project/flexwork-app.png',
    description:
      'Job search mobile app connecting professionals with opportunities. Served as UI/UX Engineer designing mobile user journeys, ergonomics wireframes, and scalable design systems.',
    features: [
      '1-Tap Quick Apply workflow allowing instant submissions with pre-saved profiles.',
      'Dynamic smart filtering by location, salary range, job type, and skill taxonomy.',
      'Interactive application tracking pipeline providing real-time hiring stage feedback.',
    ],
    designThinking: {
      empathize:
        'Researched young professionals and freelancers to understand frictions when applying for vacancies on mobile devices.',
      define:
        'Pinpointed core pain points: overly tedious mobile application forms, inaccurate vacancy filters, and total lack of application progress tracking.',
      ideate:
        'Formulated 1-Tap Quick Apply, smart skill/location-based filters, and a real-time visual application tracking pipeline.',
      prototype:
        'Created mobile wireframes and interactive Figma prototypes structured around one-handed ergonomics and clear job opportunity cards.',
      test:
        "Ran task-based usability testing ('Search UI Designer role and submit application in under 3 steps') to validate user journey efficiency.",
    },
    userFlow: [
      'Onboarding & Career Interest / Skill Preferences Setup',
      'Browse Job Opportunities with Smart Filtering & Search',
      'View Job Details, Role Requirements, & Company Culture',
      'Submit Application via 1-Tap Apply Using Saved Profile',
      'Track Live Application Status (Applied, In Review, Interview)',
    ],
    wireframe:
      'Structured screen-by-screen mobile wireframes focusing on thumb-zone ergonomics, bottom tab navigation, high-contrast role badges, and clean card spacing.',
    tags: ['UI/UX', 'Mobile Design', 'Figma', 'Prototyping'],
  },
  {
    slug: 'healthyease-uiux',
    order: 'UI/UX 04',
    title: 'HealthyEase',
    tagline:
      'Fitness monitoring and health tracking mobile UI/UX featuring daily activity rings and 1-tap quick logging.',
    category: 'UI/UX Design',
    role: 'UI/UX Engineer',
    thumbnail: '/doc-project/healthyease-app.png',
    description:
      'Fitness monitoring and health tracking application. Served as UI/UX Engineer designing engaging metric visual flows, mobile wireframes, and vibrant interfaces.',
    features: [
      'Intuitive daily activity rings visualizing workout goals, steps, and calorie burn.',
      '1-Tap quick-log tools for hydration, nutrition, and workout duration.',
      'Gamified milestones and visual progress trend analytics.',
    ],
    designThinking: {
      empathize:
        'Explored beginner workout habits and identified why users frequently abandon health tracking tools due to tedious data logging.',
      define:
        'Defined problem: Users require instant visual milestone feedback rather than manual multi-field numeric input.',
      ideate:
        'Ideated visual activity rings, 1-tap hydration and meal logging, and motivational milestone achievements.',
      prototype:
        'Built digital wireframes and interactive prototypes in Figma with vibrant color palettes, dynamic metric charts, and micro-animations.',
      test:
        'Conducted usability sessions with 5 users to ensure logging workout routines and water intake took less than 20 seconds.',
    },
    userFlow: [
      'Configure Fitness Goals & Physical Profile Setup',
      'Monitor Daily Activity Rings & Health Dashboard',
      'Log Exercise Session or Water/Calorie Intake via Quick-Log',
      'Launch Interactive Workout Session Timer',
      'Review Daily Achievement Badges & Weekly Trend Charts',
    ],
    wireframe:
      'Crafted widget-oriented mobile wireframes featuring visual metric cards, water intake progress rings, and easily reachable floating action buttons for quick logging.',
    tags: ['UI/UX', 'Mobile Design', 'Figma', 'Health Tech'],
  },
]

const uiuxProjectsId: UIUXProject[] = [
  {
    ...uiuxProjectsEn[0],
    tagline:
      'Platform manajemen proyek kolaboratif berbasis web yang dirancang dengan Design Thinking, wireframe Kanban modular, dan design system aksesibel.',
    description:
      'Platform manajemen proyek kolaboratif berbasis web. Bertindak sebagai UI/UX Engineer yang menerapkan Design Thinking untuk merancang alur pengguna, wireframe modular, dan antarmuka modern.',
    features: [
      'Penerapan metode Design Thinking menyeluruh untuk mengatasi hambatan kolaborasi tim pengembang.',
      'Kanban board modular dengan alur drag-and-drop intuitif serta indikator status sprint real-time.',
      'Sistem desain komprehensif mencakup komponen atomik, skala tipografi, dan kontras warna berstandar aksesibilitas.',
    ],
    designThinking: {
      empathize:
        'Melakukan wawancara dan observasi terhadap rekan mahasiswa dan tim pengembang mengenai kendala kolaborasi proyek digital serta pelacakan tugas yang sering tercecer.',
      define:
        'Menemukan pain point utama: antarmuka manajemen proyek yang ada terlalu rumit dan minim visualisasi progres sprint yang intuitif.',
      ideate:
        'Mengembangkan solusi Kanban Board interaktif yang minimalis, pembagian tugas berbasis peran, serta visualisasi tenggat waktu yang jelas.',
      prototype:
        'Membangun wireframe low-fidelity hingga high-fidelity interactive prototype di Figma yang memuat micro-interactions drag-and-drop antar kolom.',
      test:
        'Melakukan usability testing sederhana dengan metode cognitive walkthrough untuk memastikan alur pembuatan dan pemindahan tugas berjalan lancar.',
    },
    userFlow: [
      'Masuk ke akun / Autentikasi Pengguna',
      'Mengakses Dashboard Ikhtisar Proyek & Workspace Tim',
      'Membuat atau Memilih Task di Kanban Board (To-Do, In Progress, Done)',
      'Menetapkan Anggota Tim, Prioritas, & Tenggat Waktu',
      'Memperbarui Status Progres & Review Hasil Kerja',
    ],
    wireframe:
      'Perancangan diawali dengan wireframe Low-Fidelity (Lo-Fi) untuk menentukan hierarki navigasi sidebar dan grid 3-kolom board, lalu dikembangkan menjadi High-Fidelity (Hi-Fi) dengan kontras status prioritas yang jelas.',
  },
  {
    ...uiuxProjectsEn[1],
    tagline:
      'Desain UI/UX sistem informasi manajemen sekolah dengan alur akademik multi-peran, modul input nilai, dan wireframe dashboard.',
    description:
      'Sistem informasi manajemen sekolah. Bertindak sebagai UI/UX Engineer yang merancang alur pengguna akademik, wireframe dashboard, dan antarmuka yang ramah pengguna.',
    features: [
      'Alur pengelolaan data akademik multi-peran disesuaikan untuk guru, staf tata usaha, dan siswa.',
      'Modul input nilai cepat dan rekapitulasi presensi siswa otomatis.',
      'Antarmuka dashboard bersih yang dioptimalkan untuk perangkat laptop dan tablet sekolah.',
    ],
    designThinking: {
      empathize:
        'Mengamati alur kerja guru, staf tata usaha, dan wali murid dalam pengelolaan data akademik, nilai, dan rekapitulasi presensi harian.',
      define:
        'Merumuskan masalah: sistem konvensional rentan salah input, pencarian riwayat nilai memakan waktu lama, dan antarmuka belum terstandarisasi.',
      ideate:
        'Merancang arsitektur informasi multi-role (Admin, Guru, Siswa/Wali) dengan dashboard statistik ringkas dan tabel data yang mudah difilter.',
      prototype:
        'Merancang wireframe alur input nilai serta prototipe interaktif high-fidelity di Figma yang responsif untuk layar laptop dan tablet sekolah.',
      test:
        'Melakukan user testing bersama perwakilan guru untuk menguji kemudahan proses input nilai massal dan pencetakan rekap rapor.',
    },
    userFlow: [
      'Login Terpusat Sesuai Hak Akses (Admin / Guru / Siswa)',
      'Masuk ke Dashboard Utama (Statistik Kelas & Agenda Akademik)',
      'Memilih Menu Manajemen (Presensi, Input Nilai, Data Induk Siswa)',
      'Mengisi atau Mengubah Data Akademik dengan Validasi Otomatis',
      'Mengunduh Laporan / Rekapitulasi Rapor Digital',
    ],
    wireframe:
      'Merancang wireframe terstruktur yang menitikberatkan pada legibilitas tabel data besar, pagination yang responsif, serta formulir bertingkat untuk meminimalkan kesalahan input.',
  },
  {
    ...uiuxProjectsEn[2],
    tagline:
      'UI/UX aplikasi pencarian kerja mobile dengan ergonomi satu tangan, 1-Tap Quick Apply, dan pelacak status lamaran.',
    description:
      'Aplikasi pencarian kerja mobile yang menghubungkan para profesional dengan peluang karir. Bertindak sebagai UI/UX Engineer merancang alur mobile, ergonomi wireframe, dan sistem desain konsisten.',
    features: [
      'Alur 1-Tap Quick Apply untuk melamar lowongan kerja secara instan menggunakan profil tersimpan.',
      'Penyaringan cerdas dinamis berdasarkan lokasi, rentang gaji, tipe pekerjaan, dan kategori keahlian.',
      'Pipeline pelacakan status lamaran interaktif yang memberikan umpan balik proses rekrutmen secara transparan.',
    ],
    designThinking: {
      empathize:
        'Melakukan riset terhadap pencari kerja muda dan freelancer mengenai kendala melamar kerja lewat ponsel yang sering kali berbelit-belit.',
      define:
        'Menemukan pain points utama: formulir lamaran terlalu panjang di mobile, filter lowongan kurang akurat, dan tidak ada pelacakan status lamaran.',
      ideate:
        'Menggagas konsep 1-Tap Quick Apply, smart filter berbasis keahlian & lokasi, serta tab pelacak lamaran real-time.',
      prototype:
        'Merancang mobile wireframe dan clickable prototype di Figma dengan gestur ramah satu tangan (thumb-friendly zone) serta kartu lowongan informatif.',
      test:
        "Menguji prototype dengan skenario tugas: 'Mencari lowongan UI Designer dan mengirim lamaran dalam 3 langkah' untuk mengukur efisiensi alur.",
    },
    userFlow: [
      'Onboarding & Pemilihan Minat Karir / Keahlian',
      'Jelajah Feed Lowongan dengan Smart Filter & Fitur Pencarian',
      'Membuka Detail Lowongan, Deskripsi Pekerjaan, & Profil Perusahaan',
      'Mengajukan Lamaran Instan (1-Tap Apply) dengan Profil Terverifikasi',
      'Memantau Status Proses Lamaran (Terkirim, Ditinjau, Wawancara)',
    ],
    wireframe:
      'Penyusunan wireframe mobile screen-by-screen dengan prinsip ergonomis (bottom navigation bar, thumb-zone, dan visual hierarchy yang jelas).',
  },
  {
    ...uiuxProjectsEn[3],
    tagline:
      'UI/UX aplikasi pemantauan kebugaran dan kesehatan mobile dengan cincin aktivitas harian serta quick-log 1 sentuhan.',
    description:
      'Aplikasi pemantauan kebugaran dan pelacak kesehatan. Bertindak sebagai UI/UX Engineer merancang alur visual metrik kesehatan, mobile wireframe, dan antarmuka yang memotivasi.',
    features: [
      'Cincin aktivitas harian intuitif yang memvisualisasikan target olahraga, langkah, dan pembakaran kalori.',
      'Alur pencatatan instan (Quick-Log) 1-sentuhan untuk asupan air, nutrisi harian, dan durasi latihan fisik.',
      'Pencapaian target harian berbasis gamifikasi dengan grafik tren kesehatan yang mudah dipahami.',
    ],
    designThinking: {
      empathize:
        'Mempelajari kebiasaan pengguna pemula yang ingin memulai gaya hidup sehat namun sering berhenti karena aplikasi pencatat olahraga terlalu rumit.',
      define:
        'Problem statement: Pengguna membutuhkan visualisasi progres instan tanpa harus mengetik manual data metrik kesehatan yang rumit setiap hari.',
      ideate:
        'Merancang cincin progres harian (Activity Rings), quick-log makanan & hidrasi 1-sentuhan, serta target harian berbasis gamifikasi.',
      prototype:
        'Membangun wireframe digital dan prototipe interaktif di Figma dengan palet warna energik, grafik metrik interaktif, dan animasi mikro.',
      test:
        'Melakukan pengujian prototype dengan 5 partisipan untuk memverifikasi pencatatan air dan latihan dapat selesai dalam waktu kurang dari 20 detik.',
    },
    userFlow: [
      'Menentukan Sasaran Kebugaran & Profil Fisik Pengguna',
      'Memantau Cincin Aktivitas Harian di Dashboard Utama',
      'Mencatat Latihan Olahraga atau Asupan Air / Kalori (Quick Log)',
      'Memulai Timer Sesi Latihan Interaktif',
      'Melihat Rekap Pencapaian Harian & Grafik Kemajuan Mingguan',
    ],
    wireframe:
      'Merancang wireframe berorientasi widget metrik visual: kartu data target harian, grafik hidrasi, dan tombol logging mengambang yang mudah dijangkau jempol.',
  },
]

export function getUIUXProjects(lang: Language): UIUXProject[] {
  return lang === 'id' ? uiuxProjectsId : uiuxProjectsEn
}

export function getUIUXProjectBySlug(
  slug: string,
  lang: Language
): UIUXProject | undefined {
  return getUIUXProjects(lang).find((p) => p.slug === slug)
}

export type UnifiedProject =
  | { kind: 'frontend'; data: FrontendProject }
  | { kind: 'qa'; data: QAProject }
  | { kind: 'uiux'; data: UIUXProject }

export function getAllProjectSlugs(): string[] {
  return [
    ...frontendProjectsEn.map((p) => p.slug),
    ...getQAProjects('en').map((p) => p.slug),
    ...uiuxProjectsEn.map((p) => p.slug),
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

  const ux = getUIUXProjectBySlug(slug, lang)
  if (ux) return { kind: 'uiux', data: ux }

  return undefined
}
