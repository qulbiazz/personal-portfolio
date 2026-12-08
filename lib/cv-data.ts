import type { Language } from './translations'

export type CvTrack = 'combined' | 'qa' | 'frontend'

export interface CvProjectItem {
  title: string
  role: string
  period: string
  track: 'qa' | 'frontend' | 'both'
  portfolioSlug?: string
  repoUrl?: string
  tools: string[]
  highlights: string[]
}

export interface CvExperienceItem {
  title: string
  company: string
  period: string
  track: 'qa' | 'frontend' | 'both'
  bullets: string[]
}

export interface CvEducationItem {
  degree: string
  institution: string
  location: string
  period: string
  gpa: string
  highlights: string[]
}

export interface CvSkillGroup {
  label: string
  track: 'qa' | 'frontend' | 'both'
  items: string[]
}

export interface CvData {
  name: string
  location: string
  phone: string
  email: string
  linkedin: string
  linkedinUrl: string
  github: string
  githubUrl: string
  portfolio: string
  portfolioUrl: string
  drivePdfUrl: string
  headlines: Record<CvTrack, string>
  summaries: Record<CvTrack, string>
  trackLabels: Record<CvTrack, string>
  sectionTitles: {
    summary: string
    skills: string
    qaAndTechProjects: string
    experience: string
    education: string
    organizations: string
  }
  skillGroups: CvSkillGroup[]
  projects: CvProjectItem[]
  experiences: CvExperienceItem[]
  education: CvEducationItem[]
  organizations: {
    title: string
    org: string
    period: string
    detail: string
  }[]
}

const cvId: CvData = {
  name: 'QULBI KHUTSI AZZUMI',
  location: 'Malang, Indonesia',
  phone: '+62 857-3001-3648',
  email: 'qulbiazzumi29@gmail.com',
  linkedin: 'linkedin.com/in/qulbikhutsiazzumi',
  linkedinUrl: 'https://www.linkedin.com/in/qulbikhutsiazzumi/',
  github: 'github.com/qulbiazz',
  githubUrl: 'https://github.com/qulbiazz',
  portfolio: 'qulbi-portfolio.vercel.app',
  portfolioUrl: 'https://qulbi-portfolio.vercel.app/',
  drivePdfUrl:
    'https://drive.google.com/file/d/1UhdBwjxzVZtU4qiVq-Q0djXvS46cPrQr/view?usp=sharing',
  headlines: {
    combined:
      'Software Quality Assurance | Frontend Developer | UI/UX Designer',
    qa: 'Software Quality Assurance (Manual & Playwright E2E) | Web & UI/UX Enthusiast',
    frontend:
      'Frontend Developer | UI/UX Designer | Desainer Grafis',
  },
  trackLabels: {
    combined: 'Gabungan (QA + Frontend & UI/UX)',
    qa: 'Fokus Quality Assurance (QA)',
    frontend: 'Fokus Frontend & UI/UX',
  },
  summaries: {
    combined:
      'Mahasiswa semester 6 D-IV Teknik Informatika di Politeknik Negeri Malang (IPK 3.77/4.00) dengan kombinasi kompetensi di bidang Software Quality Assurance (QA), pengembangan frontend web, dan desain UI/UX. Berpengalaman melakukan pengujian fungsional manual (Black Box Testing), menyusun test scenario dan test case (positif & negatif), pelaporan bug terstruktur, serta otomasi pengujian E2E lintas browser menggunakan Playwright & TypeScript. Di sisi produk dan visual, memiliki pengalaman lebih dari dua tahun di UI/UX & Desain Grafis (Figma, Adobe Illustrator) serta membangun antarmuka web dengan ReactJS, Next.js, Tailwind CSS, dan Laravel Blade.',
    qa: 'Mahasiswa semester 6 D-IV Teknik Informatika di Politeknik Negeri Malang (IPK 3.77/4.00) dengan fokus kuat pada Software Quality Assurance (QA). Berpengalaman menyusun test plan, test scenario, dan test case (positif & negatif) berbasis dokumen SKPL, melakukan Black Box functional testing, mendokumentasikan defect beserta langkah reproduksi, memvalidasi kontrak REST API dan skema HTTP status, serta mengembangkan automated E2E testing lintas browser (Chromium, Firefox, WebKit) menggunakan Playwright dan TypeScript. Latar belakang UI/UX Designer (>2 tahun) turut memperkuat ketelitian dalam mengevaluasi usability, responsivitas, dan edge case dari sudut pandang pengguna.',
    frontend:
      'Mahasiswa semester 6 D-IV Teknik Informatika di Politeknik Negeri Malang (IPK 3.77/4.00) dengan minat besar pada pengembangan frontend web, desain UI/UX, dan desain grafis. Memiliki pengalaman lebih dari dua tahun sebagai UI/UX Designer dan Graphic Designer dalam menerjemahkan kebutuhan product manager dan klien menjadi wireframe, prototipe Figma, aset digital, hingga antarmuka web responsif menggunakan HTML, CSS, JavaScript, ReactJS, Next.js, Tailwind CSS, dan Laravel Blade.',
  },
  sectionTitles: {
    summary: 'Ringkasan Profesional',
    skills: 'Kompetensi & Perangkat',
    qaAndTechProjects: 'Proyek Software QA & Rekayasa Web',
    experience: 'Pengalaman Kerja & Magang',
    education: 'Pendidikan',
    organizations: 'Organisasi & Pencapaian',
  },
  skillGroups: [
    {
      label: 'Quality Assurance & Testing',
      track: 'qa',
      items: [
        'Manual Functional Testing (Black Box)',
        'Test Plan, Test Scenario & Test Case Design',
        'Positive, Negative & Boundary Testing',
        'Regression & Cross-Browser Testing',
        'Bug Reporting & Root-Cause Analysis',
        'Playwright (TypeScript) E2E Automation',
        'Postman (REST API & HTTP Status Validation)',
        'PHPUnit Feature Checks',
      ],
    },
    {
      label: 'Frontend & Desain UI/UX',
      track: 'frontend',
      items: [
        'HTML5, CSS3, JavaScript, TypeScript',
        'ReactJS, Next.js, Tailwind CSS, Laravel Blade',
        'REST API Integration & Responsive Design',
        'UI/UX Prototyping & Wireframing (Figma)',
        'Usability Evaluation & Design System',
        'Adobe Illustrator, CorelDraw, Canva',
      ],
    },
    {
      label: 'Backend, Basis Data & Kolaborasi',
      track: 'both',
      items: [
        'Laravel, PHP, FastAPI (Python), Java',
        'PostgreSQL, MySQL',
        'Git & GitHub, Visual Studio Code',
        'WordPress, Webflow',
        'Manajemen Proyek (WBS & Traceability SKPL)',
      ],
    },
  ],
  projects: [
    {
      title: 'SIAKAD Automated E2E Testing (Politeknik Negeri Malang)',
      role: 'QA Automation Student Researcher (Mata Kuliah PMPL)',
      period: '2026',
      track: 'qa',
      portfolioSlug: 'siakad-automated-testing',
      repoUrl: 'https://github.com/qulbiazz/playwright-siakad',
      tools: ['Playwright v1.64.1', 'TypeScript', 'Chromium', 'Firefox', 'WebKit', 'Node.js'],
      highlights: [
        'Membangun test suite otomatis lintas browser (Chromium, Firefox, WebKit) menggunakan Playwright Test dan TypeScript (`tests/siakad.spec.ts`) untuk memverifikasi ketersediaan halaman, HTTP status < 400, visibilitas DOM, dan deteksi tautan navigasi pada portal SIAKAD POLINEMA.',
        'Mengeksekusi 9 browser test runs dengan hasil 7/9 passed dan mendokumentasikan 1 defect yang dapat direproduksi secara objektif terkait locator `getByRole("link")` yang mengembalikan 0 elemen pada Firefox dan WebKit saat `domcontentloaded`.',
        'Menyusun laporan pengujian lengkap berisi cakupan uji (in-scope/out-of-scope), tabel test case (`TC001`–`TC003`), screenshot bukti eksekusi, serta hipotesis akar masalah.',
      ],
    },
    {
      title: 'Lokachara — Sistem Pemesanan Wisata & Black Box Testing',
      role: 'Project Manager, Kontributor QA & Frontend',
      period: '2025 – 2026',
      track: 'both',
      portfolioSlug: 'lokachara-manual-testing',
      repoUrl: 'https://github.com/qulbiazz/trip_web',
      tools: ['Black Box Testing', 'SKPL Traceability', 'PHPUnit 11', 'Laravel 12', 'Filament v4', 'MySQL', 'Tailwind CSS'],
      highlights: [
        'Menyusun dan mengeksekusi Black Box Functional Testing terhadap dokumen SKPL pada modul pemesanan publik (katalog destinasi, kuota kursi real-time, guest checkout, alamat jemput kondisional Bromo, kode promo, invoice HTML) dan dashboard admin Filament.',
        'Memvalidasi kasus batas & negatif (pemesanan melebihi sisa kursi, jadwal berstatus dibatalkan, input kondisional) yang didukung 9 PHPUnit feature checks serta mencatat bug UI responsif mobile dan keterlambatan antrean email konfirmasi.',
        'Memimpin tim pengembang dan turut mengimplementasikan komponen antarmuka responsif menggunakan Blade & Tailwind CSS.',
      ],
    },
    {
      title: 'AgeLens — Aplikasi Estimasi Usia & Kontrol Akses Konten',
      role: 'Anggota Tim Frontend & Integrasi Sistem',
      period: '2026',
      track: 'both',
      portfolioSlug: 'agelens-frontend',
      repoUrl: 'https://github.com/qulbiazz/AgeLens',
      tools: ['Next.js 16', 'React 19', 'TypeScript', 'Laravel 13 REST API', 'FastAPI', 'MediaPipe'],
      highlights: [
        'Mengimplementasikan alur autentikasi (`/login`, `/register`), verifikasi kamera/foto wajah berbasis MediaPipe, serta integrasi katalog film terproteksi.',
        'Memvalidasi kontrak API lintas 3 layanan terpisah (Next.js, Laravel 13, FastAPI), kebijakan otorisasi fail-closed di sisi server (`effective_access <= parent_max_access`), dan penanganan input negatif (citra tanpa wajah / multi-wajah / format tidak valid).',
      ],
    },
    {
      title: 'Web Profile & Backoffice Lab InLET POLINEMA',
      role: 'Project Manager, Analis Sistem & Kontributor Frontend',
      period: '2025',
      track: 'both',
      portfolioSlug: 'inlet-frontend',
      repoUrl: 'https://github.com/qulbiazz/KEL6_PBL_LAB_IS',
      tools: ['PHP', 'PostgreSQL', 'Tailwind CSS', 'Black Box Bug Tracking', 'WBS', 'PhpSpreadsheet'],
      highlights: [
        'Mengelola Work Breakdown Structure (WBS), penelusuran kebutuhan sistem, serta daftar perbaikan bug Black Box (tautan banner carousel, halaman detail produk/berita, dan active state navigasi) hingga serah terima proyek.',
        'Berkontribusi pada styling antarmuka responsif, fitur ekspor presensi spreadsheet, dan optimasi aset gambar.',
      ],
    },
    {
      title: 'REST API Testing & Validasi Kontrak (Postman)',
      role: 'Praktik Pengujian API & Integrasi',
      period: '2026',
      track: 'qa',
      portfolioSlug: 'api-testing-postman',
      tools: ['Postman', 'REST API', 'HTTP Status Codes', 'JSON Schema Validation'],
      highlights: [
        'Merancang skenario pengujian endpoint REST API mencakup validasi status code positif (`200`/`201`), pemeriksaan autentikasi & otorisasi (`401`/`403`), serta penanganan payload negatif (`400`/`422`).',
      ],
    },
  ],
  experiences: [
    {
      title: 'Magang Desain Visual',
      company: 'JackTrans Malang',
      period: 'Januari 2026 - Juli 2026',
      track: 'frontend',
      bullets: [
        'Membuat desain konten visual statis untuk media sosial program, termasuk postingan feed, carousel edukasi, poster informasi, dan visual pendukung lainnya.',
        'Menulis caption akhir yang ringkas dan jelas serta melakukan pengecekan ketepatan informasi jadwal dan layanan sebelum publikasi.',
      ],
    },
    {
      title: 'Magang Desain Grafis',
      company: 'Kampus Indonesia',
      period: 'Januari 2026 - Mei 2026',
      track: 'frontend',
      bullets: [
        'Mendesain aset visual untuk produk digital program (sampul modul, tata letak e-book, lembar kerja) serta konten media sosial dan materi presentasi internal.',
        'Menjaga konsistensi template desain dan melakukan pemeriksaan kualitas konten (typo, keselarasan layout, dan kepatuhan brand) sebelum dirilis.',
      ],
    },
    {
      title: 'Desain Grafis',
      company: 'Goals Academy',
      period: 'Maret 2026 - Mei 2026',
      track: 'frontend',
      bullets: [
        'Membuat desain konten media sosial, aset pembelajaran digital (sampul modul, e-book, lembar kerja), serta materi non-konten (presentation deck, one-pager) selaras dengan branding perusahaan.',
        'Mengerjakan desain dengan tenggat waktu ketat dan memverifikasi kesesuaian hasil desain terhadap brief dan SOP tim.',
      ],
    },
    {
      title: 'Magang Desain Grafis',
      company: 'Deary Castle',
      period: 'April 2025 - Agustus 2025',
      track: 'frontend',
      bullets: [
        'Mendesain visual untuk Instagram Stories dan materi konten tambahan sesuai arahan kreatif.',
        'Menyusun brief desain serta memeriksa detail tata letak dan kesiapan spesifikasi aset sebelum digunakan.',
      ],
    },
    {
      title: 'Magang UI/UX Designer',
      company: 'EXPINC Indonesia',
      period: 'Januari 2024 - Juni 2024',
      track: 'both',
      bullets: [
        'Membuat wireframe, prototipe interaktif, serta elemen visual (ikon, tombol, tipografi, skema warna) sesuai panduan gaya dan identitas merek.',
        'Berkolaborasi bersama tim pengembang untuk memverifikasi akurasi implementasi desain UI pada produk digital serta menangani materi cetak.',
      ],
    },
    {
      title: 'Magang UI/UX Designer',
      company: 'PT. GET APLIKASI INDONESIA',
      period: 'Januari 2023 - Desember 2023',
      track: 'both',
      bullets: [
        'Membuat wireframe dan prototipe guna memvisualisasikan alur pengguna dan rancangan antarmuka awal.',
        'Mengembangkan sistem elemen visual (ikon, tombol, tipografi, warna) sesuai panduan merek dan berkolaborasi erat dengan developer untuk memastikan implementasi desain yang akurat dan minim inkonsistensi UI.',
      ],
    },
  ],
  education: [
    {
      degree: 'Sarjana Sains Terapan (D-IV) Teknik Informatika',
      institution: 'Politeknik Negeri Malang',
      location: 'Malang, Indonesia',
      period: '2024 – Sekarang (Semester 6)',
      gpa: 'IPK: 3.77 / 4.00',
      highlights: [
        'Mata kuliah relevan: Penjaminan Mutu Perangkat Lunak (PMPL), Pemrograman Web Lanjut, Analisis & Desain Berorientasi Objek, serta Manajemen Basis Data.',
        'Kontingen PKM-KC (Program Kreativitas Mahasiswa - Karsa Cipta) Politeknik Negeri Malang 2025.',
      ],
    },
    {
      degree: 'Rekayasa Perangkat Lunak',
      institution: 'SMK Negeri 1 Kepanjen',
      location: 'Malang, Indonesia',
      period: '2021 – 2024',
      gpa: 'Nilai Akhir: 87.57 / 100.00',
      highlights: [
        'Finalis Lomba FIKSI (Festival Inovasi dan Kewirausahaan Siswa Indonesia) SMK Tingkat Nasional 2022 — Kemendikbudristek.',
      ],
    },
  ],
  organizations: [
    {
      title: 'Kepala Bagian Non-Operasional & Web Developer',
      org: 'UKM Usaha Mahasiswa POLINEMA',
      period: '2026',
      detail:
        'Membangun dan memelihara website informasi resmi organisasi serta memvalidasi responsivitas tampilan mobile.',
    },
    {
      title: 'Ketua Pelaksana – GREATS 2025 (Kompetisi Nasional)',
      org: 'UKM Usaha Mahasiswa POLINEMA',
      period: '2025',
      detail:
        'Mengawal alur registrasi peserta, penjadwalan, dan koordinasi operasional lintas divisi.',
    },
    {
      title: 'Anggota Divisi Kreatif & Web Developer',
      org: 'UKM Pendidikan dan Penalaran POLINEMA',
      period: '2025',
      detail:
        'Mengembangkan dan memelihara portal web WordPress organisasi serta memeriksa tampilan lintas perangkat.',
    },
    {
      title: 'Anggota Kelas UI/UX Design',
      org: 'Workshop Riset Informatika (WRI) POLINEMA',
      period: '2025',
      detail:
        'Mempelajari arsitektur informasi, wireframing, aksesibilitas, dan usability testing aplikasi web & mobile.',
    },
  ],
}

const cvEn: CvData = {
  ...cvId,
  drivePdfUrl:
    'https://drive.google.com/file/d/196LU47QA2WYuW9Pqre8z9oi0vZLOzVeM/view?usp=sharing',
  headlines: {
    combined:
      'Software Quality Assurance | Frontend Developer | UI/UX Designer',
    qa: 'Software Quality Assurance (Manual & Playwright E2E) | Web & UI/UX Enthusiast',
    frontend:
      'Frontend Developer | UI/UX Designer | Graphic Designer',
  },
  trackLabels: {
    combined: 'Combined (QA + Frontend & UI/UX)',
    qa: 'Quality Assurance (QA) Focus',
    frontend: 'Frontend & UI/UX Focus',
  },
  summaries: {
    combined:
      '6th-semester D-IV Informatics Engineering student at State Polytechnic of Malang (GPA 3.77/4.00) combining Software Quality Assurance (QA), Frontend Web Development, and UI/UX Design competencies. Experienced in Manual Functional Testing (Black Box), authoring positive & negative test scenarios/cases, structured defect reporting, and cross-browser E2E automation with Playwright & TypeScript. Also brings over two years of UI/UX & Graphic Design experience (Figma, Adobe Illustrator) alongside frontend implementation with ReactJS, Next.js, Tailwind CSS, and Laravel Blade.',
    qa: '6th-semester D-IV Informatics Engineering student at State Polytechnic of Malang (GPA 3.77/4.00) focused on Software Quality Assurance (QA). Experienced in creating SKPL-aligned test plans, test scenarios, and positive/negative test cases, executing Black Box functional testing, documenting reproducible bug reports, validating REST API status codes, and building cross-browser E2E automation suites (Chromium, Firefox, WebKit) using Playwright & TypeScript. Over two years of UI/UX Design experience strengthens attention to usability, responsiveness, and user-facing edge cases.',
    frontend:
      '6th-semester D-IV Informatics Engineering student at State Polytechnic of Malang (GPA 3.77/4.00) passionate about frontend web engineering, UI/UX design, and visual design. Brings over two years of hands-on internship experience translating product requirements into wireframes, Figma prototypes, brand assets, and responsive web interfaces using HTML, CSS, JavaScript, ReactJS, Next.js, Tailwind CSS, and Laravel Blade.',
  },
  sectionTitles: {
    summary: 'Professional Summary',
    skills: 'Technical Skills & Tools',
    qaAndTechProjects: 'Software QA & Web Engineering Projects',
    experience: 'Work & Internship Experience',
    education: 'Education',
    organizations: 'Organizations & Achievements',
  },
  skillGroups: [
    {
      label: 'Quality Assurance & Testing',
      track: 'qa',
      items: [
        'Manual Functional Testing (Black Box)',
        'Test Plan, Test Scenario & Test Case Design',
        'Positive, Negative & Boundary Testing',
        'Regression & Cross-Browser Testing',
        'Bug Reporting & Root-Cause Analysis',
        'Playwright (TypeScript) E2E Automation',
        'Postman (REST API & HTTP Status Validation)',
        'PHPUnit Feature Checks',
      ],
    },
    {
      label: 'Frontend Development & UI/UX Design',
      track: 'frontend',
      items: [
        'HTML5, CSS3, JavaScript, TypeScript',
        'ReactJS, Next.js, Tailwind CSS, Laravel Blade',
        'REST API Integration & Responsive Design',
        'UI/UX Prototyping & Wireframing (Figma)',
        'Usability Evaluation & Design Systems',
        'Adobe Illustrator, CorelDraw, Canva',
      ],
    },
    {
      label: 'Backend, Databases & Collaboration',
      track: 'both',
      items: [
        'Laravel, PHP, FastAPI (Python), Java',
        'PostgreSQL, MySQL',
        'Git & GitHub, Visual Studio Code',
        'WordPress, Webflow',
        'Project Management (WBS & SKPL Traceability)',
      ],
    },
  ],
  projects: [
    {
      title: 'SIAKAD Automated E2E Testing (State Polytechnic of Malang)',
      role: 'QA Automation Student Researcher (PMPL Coursework)',
      period: '2026',
      track: 'qa',
      portfolioSlug: 'siakad-automated-testing',
      repoUrl: 'https://github.com/qulbiazz/playwright-siakad',
      tools: ['Playwright v1.64.1', 'TypeScript', 'Chromium', 'Firefox', 'WebKit', 'Node.js'],
      highlights: [
        'Developed a cross-browser Playwright Test + TypeScript suite (`tests/siakad.spec.ts`) verifying homepage availability, HTTP status < 400, DOM visibility, and navigation link detection across Chromium, Firefox, and WebKit.',
        'Executed 9 browser test runs (7/9 passed) and documented an objective, reproducible bug report where `getByRole("link")` returned 0 elements on Firefox and WebKit at `domcontentloaded`.',
        'Authored structured QA documentation covering scope boundaries, test case tables (`TC001`–`TC003`), execution screenshots, and root-cause hypotheses.',
      ],
    },
    {
      title: 'Lokachara — Tourism Booking System & Black Box Testing',
      role: 'Project Manager, QA & Frontend Contributor',
      period: '2025 – 2026',
      track: 'both',
      portfolioSlug: 'lokachara-manual-testing',
      repoUrl: 'https://github.com/qulbiazz/trip_web',
      tools: ['Black Box Testing', 'SKPL Traceability', 'PHPUnit 11', 'Laravel 12', 'Filament v4', 'MySQL', 'Tailwind CSS'],
      highlights: [
        'Authored and executed Black Box Functional Testing against SKPL specifications across public booking workflows (real-time seat quota, guest checkout, conditional Bromo pickup address, promo discounts, HTML invoice) and Filament admin operations.',
        'Validated negative & boundary rules (over-capacity bookings, cancelled schedule blocking) backed by 9 PHPUnit feature checks, and logged mobile UI layout inconsistencies and confirmation email latency defects.',
        'Led the development team and contributed responsive UI components using Blade and Tailwind CSS.',
      ],
    },
    {
      title: 'AgeLens — Age Estimation & Content Access Control Web App',
      role: 'Frontend & System Integration Team Member',
      period: '2026',
      track: 'both',
      portfolioSlug: 'agelens-frontend',
      repoUrl: 'https://github.com/qulbiazz/AgeLens',
      tools: ['Next.js 16', 'React 19', 'TypeScript', 'Laravel 13 REST API', 'FastAPI', 'MediaPipe'],
      highlights: [
        'Implemented authentication views (`/login`, `/register`), MediaPipe facial capture verification UI, and protected film catalog features.',
        'Verified API contracts across 3 decoupled services (Next.js, Laravel 13, FastAPI), server-side fail-closed authorization (`effective_access <= parent_max_access`), and negative input handling (no face / multi-face / invalid images).',
      ],
    },
    {
      title: 'InLET POLINEMA — Lab Web Profile & Backoffice Portal',
      role: 'Project Manager, System Analyst & Frontend Contributor',
      period: '2025',
      track: 'both',
      portfolioSlug: 'inlet-frontend',
      repoUrl: 'https://github.com/qulbiazz/KEL6_PBL_LAB_IS',
      tools: ['PHP', 'PostgreSQL', 'Tailwind CSS', 'Black Box Bug Tracking', 'WBS', 'PhpSpreadsheet'],
      highlights: [
        'Managed Work Breakdown Structure (WBS), requirement traceability, and Black Box bug fixing checklists (carousel link mapping, missing detail views, active navbar states) through project delivery.',
        'Contributed responsive frontend styling, attendance spreadsheet export features, and image optimization utilities.',
      ],
    },
    {
      title: 'REST API Testing & Contract Validation (Postman)',
      role: 'API Testing Practice',
      period: '2026',
      track: 'qa',
      portfolioSlug: 'api-testing-postman',
      tools: ['Postman', 'REST API', 'HTTP Status Codes', 'JSON Schema Validation'],
      highlights: [
        'Designed REST API test scenarios covering positive status validation (`200`/`201`), auth boundary checks (`401`/`403`), and negative payload validation (`400`/`422`).',
      ],
    },
  ],
  experiences: [
    {
      title: 'Visual Design Intern',
      company: 'JackTrans Malang',
      period: 'January 2026 - July 2026',
      track: 'frontend',
      bullets: [
        'Designed static visual content for social media programs, including feed posts, educational carousels, and informational posters.',
        'Wrote concise final captions and verified accuracy of schedule and service information prior to publication.',
      ],
    },
    {
      title: 'Graphic Design Intern',
      company: 'Kampus Indonesia',
      period: 'January 2026 - May 2026',
      track: 'frontend',
      bullets: [
        'Designed digital learning assets (module covers, e-book layouts, worksheets), social media posts, and internal presentation collateral.',
        'Standardized reusable templates and performed pre-publication quality checks on layout alignment, copy accuracy, and brand consistency.',
      ],
    },
    {
      title: 'Graphic Designer',
      company: 'Goals Academy',
      period: 'March 2026 - May 2026',
      track: 'frontend',
      bullets: [
        'Produced social media campaigns, digital learning materials, and non-content visuals (presentation decks, program one-pagers) aligned with brand guidelines.',
        'Delivered urgent design requests under tight deadlines while verifying strict compliance with team briefs and SOPs.',
      ],
    },
    {
      title: 'Graphic Design Intern',
      company: 'Deary Castle',
      period: 'April 2025 - August 2025',
      track: 'frontend',
      bullets: [
        'Created Instagram Stories visuals and supplementary marketing collateral.',
        'Drafted design briefs for creative direction and reviewed layout alignment before asset delivery.',
      ],
    },
    {
      title: 'UI/UX Designer Intern',
      company: 'EXPINC Indonesia',
      period: 'January 2024 - June 2024',
      track: 'both',
      bullets: [
        'Created wireframes, prototypes, and visual UI elements (icons, buttons, typography, color schemes) aligned with brand guidelines.',
        'Collaborated with developers to verify accurate frontend implementation of UI designs alongside print media assets.',
      ],
    },
    {
      title: 'UI/UX Designer Intern',
      company: 'PT. GET APLIKASI INDONESIA',
      period: 'January 2023 - December 2023',
      track: 'both',
      bullets: [
        'Designed wireframes and interactive prototypes to visualize early user flows and product concepts.',
        'Built visual UI components matching style guides and worked closely with engineering teams to ensure accurate implementation and reduce UI inconsistencies.',
      ],
    },
  ],
  education: [
    {
      degree: 'Bachelor of Applied Science (D-IV) in Informatics Engineering',
      institution: 'State Polytechnic of Malang',
      location: 'Malang, Indonesia',
      period: '2024 – Present (6th Semester)',
      gpa: 'GPA: 3.77 / 4.00',
      highlights: [
        'Relevant coursework: Software Quality Assurance (PMPL), Advanced Web Programming, Object-Oriented Analysis & Design, and Database Management.',
        'Selected contingent for PKM-KC (Student Creativity Program — Karsa Cipta) 2025.',
      ],
    },
    {
      degree: 'Software Engineering (Rekayasa Perangkat Lunak)',
      institution: 'SMK Negeri 1 Kepanjen',
      location: 'Malang, Indonesia',
      period: '2021 – 2024',
      gpa: 'Final Score: 87.57 / 100.00',
      highlights: [
        'National Finalist — FIKSI (Indonesian Student Innovation & Entrepreneurship Festival) 2022 organized by the Ministry of Education.',
      ],
    },
  ],
  organizations: [
    {
      title: 'Head of Non-Operational Division & Web Developer',
      org: 'UKM Usaha Mahasiswa POLINEMA',
      period: '2026',
      detail:
        'Built and maintained the official organization website and verified mobile layout usability.',
    },
    {
      title: 'Project Leader – GREATS 2025 (National Competition)',
      org: 'UKM Usaha Mahasiswa POLINEMA',
      period: '2025',
      detail:
        'Oversaw participant registration flows, event scheduling, and cross-division execution.',
    },
    {
      title: 'Creative Division Member & Web Developer',
      org: 'UKM Pendidikan dan Penalaran POLINEMA',
      period: '2025',
      detail:
        'Developed and maintained the organization WordPress portal with cross-device display checks.',
    },
    {
      title: 'UI/UX Class Member',
      org: 'Workshop Riset Informatika (WRI) POLINEMA',
      period: '2025',
      detail:
        'Practiced information architecture, wireframing, accessibility principles, and usability testing.',
    },
  ],
}

export function getCvData(language: Language): CvData {
  return language === 'id' ? cvId : cvEn
}

/**
 * Generates an ATS-friendly plain text representation of the CV for clipboard copying.
 */
export function buildPlainTextCv(data: CvData, track: CvTrack): string {
  const visibleProjects = data.projects.filter(
    (p) => track === 'combined' || p.track === 'both' || p.track === track
  )
  const visibleSkills =
    track === 'combined'
      ? data.skillGroups
      : [
          ...data.skillGroups.filter((g) => g.track === track),
          ...data.skillGroups.filter((g) => g.track !== track),
        ]

  const lines: string[] = [
    data.name,
    data.headlines[track],
    `${data.location} | ${data.phone} | ${data.email}`,
    `${data.linkedin} | ${data.github} | ${data.portfolioUrl}`,
    '',
    data.sectionTitles.summary.toUpperCase(),
    data.summaries[track],
    '',
    data.sectionTitles.skills.toUpperCase(),
    ...visibleSkills.map((g) => `- ${g.label}: ${g.items.join(', ')}`),
    '',
    data.sectionTitles.qaAndTechProjects.toUpperCase(),
    ...visibleProjects.flatMap((p) => [
      `${p.title} | ${p.role} (${p.period})`,
      `Tools: ${p.tools.join(', ')}`,
      ...p.highlights.map((h) => `• ${h}`),
      '',
    ]),
    data.sectionTitles.experience.toUpperCase(),
    ...data.experiences.flatMap((e) => [
      `${e.title} | ${e.company} | ${e.period}`,
      ...e.bullets.map((b) => `• ${b}`),
      '',
    ]),
    data.sectionTitles.education.toUpperCase(),
    ...data.education.flatMap((ed) => [
      `${ed.degree} | ${ed.institution} (${ed.period}) — ${ed.gpa}`,
      ...ed.highlights.map((h) => `• ${h}`),
      '',
    ]),
    data.sectionTitles.organizations.toUpperCase(),
    ...data.organizations.map(
      (o) => `• ${o.title} — ${o.org} (${o.period}): ${o.detail}`
    ),
  ]

  return lines.join('\n')
}
