import type { Language } from './translations'

export type CvTrack = 'all' | 'fullstack' | 'qa'

export interface CvProjectItem {
  title: string
  role: string
  period: string
  track: 'qa' | 'fullstack' | 'both'
  portfolioSlug?: string
  repoUrl?: string
  tools: string[]
  highlights: string[]
}

export interface CvExperienceItem {
  title: string
  company: string
  period: string
  track: 'qa' | 'fullstack' | 'both'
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
  track: 'qa' | 'fullstack' | 'both'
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
    'https://drive.google.com/file/d/10cQTvmhkfXdrL-0ZT1IREZuhCMk8eRT2/view?usp=sharing',
  headlines: {
    all: 'Software Engineer | Full-Stack, Machine Learning & Quality Assurance',
    fullstack: 'Software Engineer — Full-Stack Web, Mobile & Machine Learning',
    qa: 'Software Engineer — Software Quality Assurance & Test Automation',
  },
  trackLabels: {
    all: 'Software Engineer (Lengkap)',
    fullstack: 'Fokus Full-Stack & Machine Learning',
    qa: 'Fokus Software Quality Assurance',
  },
  summaries: {
    all: 'Mahasiswa D-IV Teknik Informatika di Politeknik Negeri Malang (IPK 3.77/4.00) dengan fokus pada Software Engineering dan pengembangan aplikasi. Berpengalaman membangun aplikasi web dan mobile full-stack (React.js, Next.js, Laravel, PHP, Flutter), mengelola basis data relasional (MySQL, PostgreSQL), mengimplementasikan model machine learning (Python, FastAPI, OpenCV, Scikit-learn), serta melakukan pengujian perangkat lunak (Black Box Testing, Postman API Testing, Playwright & TypeScript).',
    fullstack:
      'Mahasiswa D-IV Teknik Informatika di Politeknik Negeri Malang (IPK 3.77/4.00) yang berfokus pada pengembangan perangkat lunak full-stack dan machine learning. Terbiasa merancang arsitektur aplikasi, mengintegrasikan REST API, mengelola basis data MySQL/PostgreSQL, serta membangun antarmuka web (React.js, Next.js, Laravel, Tailwind CSS) dan mobile (Flutter).',
    qa: 'Mahasiswa D-IV Teknik Informatika di Politeknik Negeri Malang (IPK 3.77/4.00) dengan pengalaman kuat pada Software Quality Assurance dalam siklus rekayasa perangkat lunak. Terampil menyusun test plan, test scenario, dan test case berbasis SKPL, melakukan Black Box testing, memvalidasi kontrak REST API dengan Postman, serta mengembangkan automated E2E testing lintas browser menggunakan Playwright dan TypeScript.',
  },
  sectionTitles: {
    summary: 'Ringkasan Profesional',
    skills: 'Kompetensi Teknis',
    qaAndTechProjects: 'Proyek Software Engineering',
    experience: 'Pengalaman Rekayasa Perangkat Lunak',
    education: 'Pendidikan',
    organizations: 'Organisasi & Pencapaian Teknis',
  },
  skillGroups: [
    {
      label: 'Bahasa Pemrograman & Basis Data',
      track: 'both',
      items: ['PHP', 'JavaScript', 'TypeScript', 'Python', 'Dart', 'MySQL', 'PostgreSQL'],
    },
    {
      label: 'Frontend, Backend & Machine Learning',
      track: 'fullstack',
      items: [
        'React.js',
        'Next.js',
        'Tailwind CSS',
        'Flutter',
        'Laravel',
        'Node.js',
        'FastAPI',
        'REST API',
        'Scikit-learn',
        'OpenCV',
        'Pandas',
        'NumPy',
        'Feature Extraction',
        'Classification Algorithms',
      ],
    },
    {
      label: 'Software Testing & Engineering Tools',
      track: 'qa',
      items: [
        'Playwright (TypeScript E2E)',
        'Manual Functional Testing (Black Box)',
        'Postman (REST API Validation)',
        'PHPUnit Feature Checks',
        'Git & GitHub',
        'Docker',
      ],
    },
  ],
  projects: [
    {
      title: 'AgeLens — Klasifikasi Usia Wajah & Kontrol Akses Konten',
      role: 'Full-Stack & ML Integration Developer',
      period: '2026',
      track: 'fullstack',
      portfolioSlug: 'agelens',
      repoUrl: 'https://github.com/qulbiazz/AgeLens',
      tools: ['Python', 'FastAPI', 'OpenCV', 'SVM', 'LBP', 'BSIF', 'LPQ', 'Next.js', 'Laravel 13'],
      highlights: [
        'Mengintegrasikan frontend Next.js & React, backend REST API Laravel 13, dan layanan inferensi ML Python FastAPI.',
        'Mendukung pipeline klasifikasi usia berbasis wajah (OpenCV, LBP, BSIF, LPQ, SVM) dengan kebijakan otorisasi fail-closed di sisi server.',
      ],
    },
    {
      title: 'HoaxCheck — Klasifikasi Teks Berita Hoaks Berbasis Mobile & NLP',
      role: 'Mobile & Machine Learning Developer',
      period: '2025 – 2026',
      track: 'fullstack',
      portfolioSlug: 'hoaxcheck',
      tools: ['Flutter', 'Dart', 'Python', 'TF-IDF', 'Logistic Regression', 'SVM', 'Scikit-learn'],
      highlights: [
        'Membangun pipeline prapemrosesan teks dan ekstraksi fitur TF-IDF menggunakan Python & Scikit-learn.',
        'Melatih model Logistic Regression dan SVM untuk klasifikasi potensi hoaks serta mengintegrasikannya dengan antarmuka mobile Flutter.',
      ],
    },
    {
      title: 'Lokachara — Platform Pemesanan Wisata Full-Stack',
      role: 'Project Manager & Full-Stack Contributor',
      period: '2025 – 2026',
      track: 'both',
      portfolioSlug: 'lokachara',
      repoUrl: 'https://github.com/qulbiazz/trip_web',
      tools: ['Laravel 12', 'PHP', 'Filament', 'MySQL', 'Tailwind CSS', 'PHPUnit 11'],
      highlights: [
        'Mengembangkan sistem pemesanan wisata berbasis Laravel 12, Filament, dan MySQL dengan ketersediaan kursi real-time dan invoice HTML otomatis.',
        'Menjalankan Black Box Functional Testing berbasis SKPL serta memvalidasi kasus batas melalui PHPUnit feature checks.',
      ],
    },
    {
      title: 'InLET — Sistem Informasi & Manajemen Laboratorium POLINEMA',
      role: 'Project Manager & Full-Stack Contributor',
      period: '2025',
      track: 'both',
      portfolioSlug: 'inlet',
      repoUrl: 'https://github.com/qulbiazz/KEL6_PBL_LAB_IS',
      tools: ['PHP', 'PostgreSQL', 'Tailwind CSS', 'JavaScript (AJAX)', 'PhpSpreadsheet'],
      highlights: [
        'Membangun portal profil lab, sistem peminjaman alat, buku tamu/presensi, dan dasbor admin dengan persistensi PostgreSQL.',
        'Mengelola Work Breakdown Structure (WBS), alur pengembangan tim, dan verifikasi perbaikan bug.',
      ],
    },
    {
      title: 'SIAKAD Automated Testing (Politeknik Negeri Malang)',
      role: 'QA Automation Student Researcher',
      period: '2026',
      track: 'qa',
      portfolioSlug: 'siakad-automated-testing',
      repoUrl: 'https://github.com/qulbiazz/playwright-siakad',
      tools: ['Playwright', 'TypeScript', 'Chromium', 'Firefox', 'WebKit', 'Node.js'],
      highlights: [
        'Membangun test suite otomatis lintas browser menggunakan Playwright & TypeScript (`tests/siakad.spec.ts`) untuk memverifikasi status HTTP, visibilitas DOM, dan tautan navigasi.',
        'Mengeksekusi 9 browser test runs (7/9 passed) dan mendokumentasikan 1 defect yang dapat direproduksi pada Firefox dan WebKit.',
      ],
    },
    {
      title: 'REST API Testing & Validasi Kontrak (Postman)',
      role: 'Software QA & API Testing Practice',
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
      title: 'Pengembang Aplikasi Web & Integrasi Sistem (PBL & Capstone)',
      company: 'Politeknik Negeri Malang',
      period: '2025 – 2026',
      track: 'both',
      bullets: [
        'Merancang, mengembangkan, dan mengintegrasikan aplikasi full-stack (AgeLens, Lokachara, InLET) menggunakan Next.js, React, Laravel, PHP, Python FastAPI, MySQL, dan PostgreSQL.',
        'Mengelola alur kerja Git/GitHub, integrasi REST API, serta pengujian fungsional dan otomatis (Black Box, PHPUnit, Playwright).',
      ],
    },
    {
      title: 'Web Developer',
      company: 'UKM Usaha Mahasiswa POLINEMA',
      period: '2026',
      track: 'fullstack',
      bullets: [
        'Membangun dan memelihara website informasi resmi organisasi dengan struktur navigasi yang jelas dan responsif di berbagai ukuran layar.',
        'Memastikan keterbacaan informasi, struktur halaman, dan pembaruan konten berjalan teratur.',
      ],
    },
    {
      title: 'Web Developer',
      company: 'UKM Pendidikan dan Penalaran POLINEMA',
      period: '2025',
      track: 'fullstack',
      bullets: [
        'Mengembangkan dan memelihara portal web organisasi untuk publikasi kegiatan ilmiah dan arsip informasi.',
        'Melakukan pengecekan tampilan lintas perangkat serta pemeliharaan struktur konten.',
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
        'Mata kuliah relevan: Penjaminan Mutu Perangkat Lunak (PMPL), Pemrograman Web Lanjut, Analisis & Desain Berorientasi Objek, Manajemen Basis Data, serta Kecerdasan Buatan / Machine Learning.',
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
        'Mempelajari dasar pemrograman, basis data, dan pengembangan aplikasi web/desktop.',
        'Finalis FIKSI Jenjang SMK Tingkat Nasional Tahun 2022 (Kemendikbudristek).',
      ],
    },
  ],
  organizations: [
    {
      title: 'Kontingen PKM-KC 2025',
      org: 'Politeknik Negeri Malang',
      period: '2025',
      detail: 'Program Kreativitas Mahasiswa – Karsa Cipta dalam pengembangan solusi teknologi terapan.',
    },
    {
      title: 'Finalis FIKSI SMK Tingkat Nasional',
      org: 'Kemendikbudristek RI · SMKN 1 Kepanjen',
      period: '2022',
      detail: 'Kompetisi nasional inovasi dan perancangan solusi produk teknologi.',
    },
  ],
}

const cvEn: CvData = {
  ...cvId,
  headlines: {
    all: 'Software Engineer | Full-Stack, Machine Learning & Quality Assurance',
    fullstack: 'Software Engineer — Full-Stack Web, Mobile & Machine Learning',
    qa: 'Software Engineer — Software Quality Assurance & Test Automation',
  },
  trackLabels: {
    all: 'Software Engineer (Full)',
    fullstack: 'Full-Stack & ML Focus',
    qa: 'Quality Assurance Focus',
  },
  summaries: {
    all: 'Informatics Engineering student at Politeknik Negeri Malang (GPA 3.77/4.00) focused on software engineering and application development. Experienced in building full-stack web and mobile applications (React.js, Next.js, Laravel, PHP, Flutter), managing relational databases (MySQL, PostgreSQL), implementing machine learning pipelines (Python, FastAPI, OpenCV, Scikit-learn), and performing software testing (Black Box Testing, Postman API Testing, Playwright & TypeScript).',
    fullstack:
      'Informatics Engineering student at Politeknik Negeri Malang (GPA 3.77/4.00) focusing on full-stack application development and machine learning implementation. Experienced in system integration, REST API development, MySQL/PostgreSQL database management, and building web (React.js, Next.js, Laravel, Tailwind CSS) and mobile (Flutter) applications.',
    qa: 'Informatics Engineering student at Politeknik Negeri Malang (GPA 3.77/4.00) with practical experience in Software Quality Assurance within the SDLC. Skilled in designing test plans, scenarios, and test cases from SKPL specifications, executing Black Box functional testing, validating REST APIs with Postman, and building cross-browser E2E test automation with Playwright and TypeScript.',
  },
  sectionTitles: {
    summary: 'Professional Summary',
    skills: 'Technical Skills',
    qaAndTechProjects: 'Software Engineering Projects',
    experience: 'Software Engineering Experience',
    education: 'Education',
    organizations: 'Technical Activities & Achievements',
  },
  skillGroups: [
    {
      label: 'Programming Languages & Databases',
      track: 'both',
      items: ['PHP', 'JavaScript', 'TypeScript', 'Python', 'Dart', 'MySQL', 'PostgreSQL'],
    },
    {
      label: 'Frontend, Backend & Machine Learning',
      track: 'fullstack',
      items: [
        'React.js',
        'Next.js',
        'Tailwind CSS',
        'Flutter',
        'Laravel',
        'Node.js',
        'FastAPI',
        'REST API',
        'Scikit-learn',
        'OpenCV',
        'Pandas',
        'NumPy',
        'Feature Extraction',
        'Classification Algorithms',
      ],
    },
    {
      label: 'Software Testing & Engineering Tools',
      track: 'qa',
      items: [
        'Playwright (TypeScript E2E)',
        'Manual Functional Testing (Black Box)',
        'Postman (REST API Validation)',
        'PHPUnit Feature Checks',
        'Git & GitHub',
        'Docker',
      ],
    },
  ],
  projects: [
    {
      title: 'AgeLens — Face-Based Age Classification & Content Access Control',
      role: 'Full-Stack & ML Integration Developer',
      period: '2026',
      track: 'fullstack',
      portfolioSlug: 'agelens',
      repoUrl: 'https://github.com/qulbiazz/AgeLens',
      tools: ['Python', 'FastAPI', 'OpenCV', 'SVM', 'LBP', 'BSIF', 'LPQ', 'Next.js', 'Laravel 13'],
      highlights: [
        'Integrated a Next.js & React frontend, Laravel 13 REST API backend, and Python FastAPI ML inference service.',
        'Supported face-based age classification (OpenCV, LBP, BSIF, LPQ, SVM) with fail-closed server-side authorization policies.',
      ],
    },
    {
      title: 'HoaxCheck — Mobile & NLP Text Hoax Classification Application',
      role: 'Mobile & Machine Learning Developer',
      period: '2025 – 2026',
      track: 'fullstack',
      portfolioSlug: 'hoaxcheck',
      tools: ['Flutter', 'Dart', 'Python', 'TF-IDF', 'Logistic Regression', 'SVM', 'Scikit-learn'],
      highlights: [
        'Implemented text preprocessing and TF-IDF feature extraction pipelines in Python & Scikit-learn.',
        'Trained Logistic Regression and SVM classifiers for misleading/hoax text detection integrated with a Flutter mobile client.',
      ],
    },
    {
      title: 'Lokachara — Full-Stack Tourism & Travel Booking Platform',
      role: 'Project Manager & Full-Stack Contributor',
      period: '2025 – 2026',
      track: 'both',
      portfolioSlug: 'lokachara',
      repoUrl: 'https://github.com/qulbiazz/trip_web',
      tools: ['Laravel 12', 'PHP', 'Filament', 'MySQL', 'Tailwind CSS', 'PHPUnit 11'],
      highlights: [
        'Built a full-stack Laravel 12, Filament, and MySQL booking platform featuring real-time seat quotas and automated HTML invoices.',
        'Executed Black Box functional testing against SKPL requirements and verified boundary cases with PHPUnit feature checks.',
      ],
    },
    {
      title: 'InLET — Laboratory Profile & Information Management System',
      role: 'Project Manager & Full-Stack Contributor',
      period: '2025',
      track: 'both',
      portfolioSlug: 'inlet',
      repoUrl: 'https://github.com/qulbiazz/KEL6_PBL_LAB_IS',
      tools: ['PHP', 'PostgreSQL', 'Tailwind CSS', 'JavaScript (AJAX)', 'PhpSpreadsheet'],
      highlights: [
        'Built a public laboratory portal, equipment borrowing workflow, guestbook/attendance logging, and PostgreSQL-backed admin dashboard.',
        'Managed Work Breakdown Structure (WBS), team sprint coordination, and Black Box bug verification.',
      ],
    },
    {
      title: 'SIAKAD Automated Testing (Politeknik Negeri Malang)',
      role: 'QA Automation Student Researcher',
      period: '2026',
      track: 'qa',
      portfolioSlug: 'siakad-automated-testing',
      repoUrl: 'https://github.com/qulbiazz/playwright-siakad',
      tools: ['Playwright', 'TypeScript', 'Chromium', 'Firefox', 'WebKit', 'Node.js'],
      highlights: [
        'Built a cross-browser automated test suite using Playwright & TypeScript (`tests/siakad.spec.ts`) to verify HTTP status, DOM visibility, and navigation links.',
        'Executed 9 browser test runs (7/9 passed) and documented 1 reproducible defect on Firefox and WebKit.',
      ],
    },
    {
      title: 'REST API Testing & Contract Validation (Postman)',
      role: 'Software QA & API Testing Practice',
      period: '2026',
      track: 'qa',
      portfolioSlug: 'api-testing-postman',
      tools: ['Postman', 'REST API', 'HTTP Status Codes', 'JSON Schema Validation'],
      highlights: [
        'Designed REST API test scenarios covering positive status codes (`200`/`201`), auth/authorization checks (`401`/`403`), and negative payload handling (`400`/`422`).',
      ],
    },
  ],
  experiences: [
    {
      title: 'Web & Application Developer (Academic PBL & Capstone)',
      company: 'Politeknik Negeri Malang',
      period: '2025 – 2026',
      track: 'both',
      bullets: [
        'Designed, developed, and integrated full-stack applications (AgeLens, Lokachara, InLET) using Next.js, React, Laravel, PHP, Python FastAPI, MySQL, and PostgreSQL.',
        'Managed Git/GitHub workflows, REST API integration, and functional/automated testing (Black Box, PHPUnit, Playwright).',
      ],
    },
    {
      title: 'Web Developer',
      company: 'UKM Usaha Mahasiswa POLINEMA',
      period: '2026',
      track: 'fullstack',
      bullets: [
        'Developed and maintained the organization’s official web portal with clear navigation structure and mobile responsiveness.',
        'Managed structured information updates and cross-device layout checks.',
      ],
    },
    {
      title: 'Web Developer',
      company: 'UKM Pendidikan dan Penalaran POLINEMA',
      period: '2025',
      track: 'fullstack',
      bullets: [
        'Developed and maintained the organization’s web portal for academic and research publications.',
        'Verified cross-device layout consistency and structured content archives.',
      ],
    },
  ],
  education: [
    {
      degree: 'Bachelor of Applied Science (D-IV) in Informatics Engineering',
      institution: 'Politeknik Negeri Malang (State Polytechnic of Malang)',
      location: 'Malang, Indonesia',
      period: '2024 – Present (Semester 6)',
      gpa: 'GPA: 3.77 / 4.00',
      highlights: [
        'Relevant coursework: Software Quality Assurance (PMPL), Advanced Web Programming, Object-Oriented Analysis & Design, Database Management, and Machine Learning.',
        'Contingent Member, Student Creativity Program (PKM-KC) Politeknik Negeri Malang 2025.',
      ],
    },
    {
      degree: 'Software Engineering (Rekayasa Perangkat Lunak)',
      institution: 'SMK Negeri 1 Kepanjen',
      location: 'Malang, Indonesia',
      period: '2021 – 2024',
      gpa: 'Final Score: 87.57 / 100.00',
      highlights: [
        'Studied programming fundamentals, relational databases, and web/desktop application development.',
        'National Finalist, FIKSI Vocational High School Competition 2022 (Ministry of Education & Culture).',
      ],
    },
  ],
  organizations: [
    {
      title: 'PKM-KC Contingent 2025',
      org: 'Politeknik Negeri Malang',
      period: '2025',
      detail: 'Student Creativity Program – Karsa Cipta focused on applied technology development.',
    },
    {
      title: 'National Finalist – FIKSI 2022',
      org: 'Ministry of Education & Culture · SMKN 1 Kepanjen',
      period: '2022',
      detail: 'National student innovation and product solution competition.',
    },
  ],
}

export function getCvData(lang: Language): CvData {
  return lang === 'id' ? cvId : cvEn
}

export function buildPlainTextCv(cv: CvData, track: CvTrack): string {
  const filteredProjects = cv.projects.filter(
    (p) => track === 'all' || p.track === 'both' || p.track === track
  )
  const orderedSkills =
    track === 'all'
      ? cv.skillGroups
      : [
          ...cv.skillGroups.filter((g) => g.track === track),
          ...cv.skillGroups.filter((g) => g.track !== track),
        ]

  const lines: string[] = [
    cv.name,
    cv.headlines[track],
    `${cv.location} | ${cv.phone} | ${cv.email}`,
    `LinkedIn: ${cv.linkedin} | GitHub: ${cv.github} | Portfolio: ${cv.portfolio}`,
    '',
    cv.sectionTitles.summary.toUpperCase(),
    cv.summaries[track],
    '',
    cv.sectionTitles.skills.toUpperCase(),
    ...orderedSkills.map((g) => `- ${g.label}: ${g.items.join(', ')}`),
    '',
    cv.sectionTitles.qaAndTechProjects.toUpperCase(),
    ...filteredProjects.flatMap((p) => [
      `${p.title} (${p.role} | ${p.period})`,
      `Tech: ${p.tools.join(', ')}`,
      ...p.highlights.map((h) => `  * ${h}`),
      '',
    ]),
    cv.sectionTitles.experience.toUpperCase(),
    ...cv.experiences.flatMap((e) => [
      `${e.title} — ${e.company} (${e.period})`,
      ...e.bullets.map((b) => `  * ${b}`),
      '',
    ]),
    cv.sectionTitles.education.toUpperCase(),
    ...cv.education.flatMap((ed) => [
      `${ed.degree} — ${ed.institution} (${ed.period}) | ${ed.gpa}`,
      ...ed.highlights.map((h) => `  * ${h}`),
      '',
    ]),
    cv.sectionTitles.organizations.toUpperCase(),
    ...cv.organizations.map((o) => `- ${o.title} — ${o.org} (${o.period}): ${o.detail}`),
  ]

  return lines.join('\n')
}
