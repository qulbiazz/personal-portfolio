export type Language = 'en' | 'id'

export const translations = {
  en: {
    nav: {
      home: 'Home',
      about: 'About',
      skills: 'Tech Stack',
      projects: 'Projects',
      experience: 'Experience',
      contact: 'Contact',
      cv: 'Download CV',
      cta: 'Contact Me',
    },
    hero: {
      eyebrow: 'SOFTWARE ENGINEER',
      name: 'Qulbi Khutsi Azzumi',
      title: 'Software Engineer',
      tagline: 'Engineering Digital Solutions Through Code, Logic, and Innovation.',
      heading: 'Software Engineer Building Practical Digital Solutions.',
      description:
        'I design, develop, and implement software solutions through modern technologies, structured engineering practices, and continuous problem-solving.',
      intro:
        "I'm an Informatics Engineering student at Politeknik Negeri Malang with a strong interest in software engineering and application development. I enjoy building functional digital solutions, exploring modern technologies, solving technical problems, and developing reliable software systems.",
      viewProjectsCta: 'View My Projects',
      downloadCvCta: 'Download CV',
      cvLink: '/cv',
      email: 'qulbiazzumi29@gmail.com',
      githubUrl: 'https://github.com/qulbiazz',
      linkedinUrl: 'https://www.linkedin.com/in/qulbikhutsiazzumi/',
    },
    about: {
      eyebrow: 'About Me',
      title: 'Engineering',
      titleAccent: 'Background',
      paragraphs: [
        "I'm an Informatics Engineering student at Politeknik Negeri Malang with a strong interest in software engineering and application development. I enjoy building functional digital solutions, exploring modern technologies, solving technical problems, and developing reliable software systems.",
        'Across academic and collaborative engineering projects, I have worked across the full software development lifecycle—building responsive web and mobile interfaces, developing backend services and REST APIs, designing relational databases, implementing machine learning pipelines, and performing structured automated and manual software testing.',
        'I value clean architecture, maintainable code, collaborative teamwork using Git and GitHub, and continuous learning to deliver dependable software.',
      ],
      pillars: [
        {
          title: 'Full-Stack Web & Mobile',
          desc: 'Building web and mobile applications with React.js, Next.js, Tailwind CSS, Flutter, Laravel, Node.js, and FastAPI.',
        },
        {
          title: 'Backend, APIs & Databases',
          desc: 'Designing relational schemas in MySQL and PostgreSQL, integrating REST APIs, and handling server-side business logic.',
        },
        {
          title: 'Machine Learning & Software QA',
          desc: 'Implementing Python ML pipelines (OpenCV, Scikit-learn, TF-IDF) and verifying software reliability with Playwright and Postman.',
        },
      ],
      educationTitle: 'Education',
      polinema: {
        degree: 'Bachelor of Applied Science (D-IV) in Informatics Engineering',
        school: 'Politeknik Negeri Malang',
        period: '2024 – Present · Semester 6',
        summary: 'GPA: 3.77 / 4.00 · Focus: Software Engineering & Application Development',
        details: [
          'Core coursework: Software Quality Assurance, Advanced Web Programming, Object-Oriented Analysis & Design, Database Management, and Machine Learning.',
          'Contingent Member of PKM-KC (Student Creativity Program) Politeknik Negeri Malang 2025.',
          'Applied full-stack development, REST API integration, and automated testing across team-based PBL software projects.',
        ],
      },
      smk: {
        degree: 'Software Engineering (Rekayasa Perangkat Lunak)',
        school: 'SMK Negeri 1 Kepanjen',
        period: '2021 – 2024',
        summary: 'Final Score: 87.57 / 100.00 · Programming & Database Fundamentals',
        details: [
          'Built foundational skills in programming logic, relational databases, and web/desktop application development.',
          'National Finalist in FIKSI Vocational High School Competition 2022 organized by Kemendikbudristek.',
        ],
      },
    },
    skills: {
      eyebrow: 'Technical Competencies',
      title: 'Tech',
      titleAccent: 'Stack',
      subtitle:
        'Core languages, frameworks, databases, machine learning libraries, and software testing tools backed by actual project implementations.',
      categories: [
        {
          id: 'languages',
          title: 'Programming Languages',
          description: 'Core languages used across web, mobile, backend, ML, and test automation.',
          items: ['PHP', 'JavaScript', 'TypeScript', 'Python', 'Dart'],
        },
        {
          id: 'frontend',
          title: 'Frontend Development',
          description: 'Modern UI frameworks and cross-platform mobile client development.',
          items: ['React.js', 'Next.js', 'Tailwind CSS', 'Flutter'],
        },
        {
          id: 'backend',
          title: 'Backend Development',
          description: 'Server-side frameworks, RESTful services, and API architecture.',
          items: ['Laravel', 'Node.js', 'FastAPI', 'REST API'],
        },
        {
          id: 'database',
          title: 'Database',
          description: 'Relational data modeling, querying, and persistence management.',
          items: ['MySQL', 'PostgreSQL'],
        },
        {
          id: 'ml',
          title: 'Machine Learning',
          description: 'Computer vision, NLP preprocessing, feature extraction, and classification.',
          items: [
            'Scikit-learn',
            'OpenCV',
            'Pandas',
            'NumPy',
            'Feature Extraction',
            'Classification Algorithms',
          ],
        },
        {
          id: 'testing',
          title: 'Software Testing & Engineering Tools',
          description: 'Automated E2E testing, API validation, version control, and containerization.',
          items: ['Playwright', 'TypeScript', 'Postman', 'Git', 'GitHub', 'Docker'],
        },
      ],
    },
    projectsSection: {
      eyebrow: 'Featured Software Engineering Work',
      title: 'Featured',
      titleAccent: 'Projects',
      subtitle:
        'Selected software engineering projects spanning Machine Learning, Full-Stack Web & Mobile Development, and Automated Software Testing.',
      filters: {
        all: 'All Projects',
        ml: 'Machine Learning',
        fullstack: 'Full-Stack Web',
        qa: 'Quality Assurance',
      },
      viewDetails: 'View Case Study',
      viewRepo: 'Repository',
      liveDemo: 'Live Demo',
      overviewLabel: 'Overview',
      problemLabel: 'Problem Statement',
      objectivesLabel: 'Objectives',
      implementationLabel: 'Technical Implementation',
      featuresLabel: 'Key Features',
    },
    experience: {
      eyebrow: 'Technical Experience',
      title: 'Software Engineering',
      titleAccent: 'Experience',
      subtitle:
        'Hands-on software development, system integration, database management, machine learning implementation, and automated testing.',
      tabAll: 'All Technical',
      tabDev: 'Web & App Development',
      tabQa: 'Testing & Engineering',
      items: [
        {
          id: 1,
          category: 'dev',
          title: 'Full-Stack & ML Integration Contributor (Capstone / PBL)',
          organization: 'Politeknik Negeri Malang — AgeLens',
          period: '2026',
          description:
            'Collaborated on a multi-service web application integrating Next.js, Laravel 13 REST API, and a Python FastAPI machine learning service.',
          bullets: [
            'Implemented authentication flows, camera-based face verification UI, and protected content catalog integration.',
            'Integrated decoupled frontend, REST API, and OpenCV/SVM ML inference endpoints with server-side access enforcement.',
          ],
        },
        {
          id: 2,
          category: 'dev',
          title: 'Mobile & Machine Learning Developer (HoaxCheck)',
          organization: 'Academic ML & Mobile Project',
          period: '2025 – 2026',
          description:
            'Built a Flutter mobile client paired with a Python NLP classification pipeline for detecting potentially misleading or hoax text.',
          bullets: [
            'Implemented text preprocessing and TF-IDF feature extraction with Logistic Regression and SVM classifiers in Python.',
            'Developed the Flutter user interface for submitting textual claims and displaying classification outputs.',
          ],
        },
        {
          id: 3,
          category: 'dev',
          title: 'Project Manager & Full-Stack Contributor (Lokachara)',
          organization: 'Politeknik Negeri Malang — Semester 4 PBL',
          period: '2025 – 2026',
          description:
            'Coordinated development and contributed to a Laravel 12, PHP, Filament, and MySQL tourism booking platform.',
          bullets: [
            'Implemented responsive Blade & Tailwind CSS views connected to Laravel controllers and MySQL seat-quota logic.',
            'Executed Black Box functional testing against SKPL specifications and verified edge cases with PHPUnit feature checks.',
          ],
        },
        {
          id: 4,
          category: 'dev',
          title: 'Project Manager & Full-Stack Contributor (InLET)',
          organization: 'Politeknik Negeri Malang — Semester 3 PBL',
          period: '2025',
          description:
            'Led sprint coordination and contributed to a PHP, PostgreSQL, and Tailwind CSS laboratory information management system.',
          bullets: [
            'Built public portal modules, AJAX equipment availability checks, guestbook/borrowing workflows, and spreadsheet export.',
            'Managed Work Breakdown Structure (WBS) and verified Black Box bug fixes across the team.',
          ],
        },
        {
          id: 5,
          category: 'qa',
          title: 'QA Automation Student Researcher (SIAKAD Automated Testing)',
          organization: 'Politeknik Negeri Malang — Software Quality Assurance',
          period: '2026',
          description:
            'Developed cross-browser automated end-to-end tests for SIAKAD POLINEMA using Playwright and TypeScript.',
          bullets: [
            'Authored automated test cases (TC001–TC003) executed across Chromium, Firefox, and WebKit engines.',
            'Documented execution metrics (7/9 browser runs passed) and a reproducible cross-browser locator defect.',
          ],
        },
        {
          id: 6,
          category: 'dev',
          title: 'Web Developer',
          organization: 'UKM Usaha Mahasiswa & UKM Pendidikan dan Penalaran POLINEMA',
          period: '2025 – 2026',
          description:
            'Built and maintained organizational web portals for publishing official information, schedules, and academic archives.',
          bullets: [
            'Structured responsive navigation and page layouts for clear accessibility across desktop and mobile devices.',
          ],
        },
      ],
    },
    workflow: {
      eyebrow: 'Development Process',
      title: 'Engineering',
      titleAccent: 'Workflow',
      subtitle:
        'A structured approach to analyzing requirements, designing systems, writing maintainable code, and verifying software quality.',
      steps: [
        {
          step: '01',
          title: 'Requirement Analysis',
          desc: 'Clarify user needs, functional specifications (SKPL), constraints, and acceptance criteria.',
        },
        {
          step: '02',
          title: 'System Analysis & Architecture',
          desc: 'Define application modules, service boundaries, data flow, and technology stack.',
        },
        {
          step: '03',
          title: 'Database Design',
          desc: 'Model normalized relational schemas, foreign keys, and indexes in MySQL or PostgreSQL.',
        },
        {
          step: '04',
          title: 'Application Development',
          desc: 'Implement clean, modular frontend, backend, and ML components using established patterns.',
        },
        {
          step: '05',
          title: 'API Integration',
          desc: 'Connect frontend clients, REST APIs, and ML inference services with clear request/response contracts.',
        },
        {
          step: '06',
          title: 'Testing & Debugging',
          desc: 'Verify behavior via Black Box testing, Postman API validation, and Playwright E2E automation.',
        },
        {
          step: '07',
          title: 'Deployment & Maintenance',
          desc: 'Package, deploy, monitor logs, and iterate on bug fixes and performance improvements.',
        },
      ],
    },
    footer: {
      eyebrow: 'Get In Touch',
      title: "Let's Build Something",
      titleAccent: 'Great Together.',
      desc: "I'm open to software engineering opportunities, technical collaborations, internships, and projects where I can contribute, learn, and grow.",
      email: 'Email',
      github: 'GitHub',
      linkedin: 'LinkedIn',
      copied: 'Copied to clipboard!',
      clickToCopy: 'Copy',
      builtWith: 'Built with Next.js, TypeScript & Tailwind CSS.',
      rights: '© 2026 Qulbi Khutsi Azzumi. Software Engineer.',
    },
  },
  id: {
    nav: {
      home: 'Beranda',
      about: 'Tentang',
      skills: 'Tech Stack',
      projects: 'Proyek',
      experience: 'Pengalaman',
      contact: 'Kontak',
      cv: 'Unduh CV',
      cta: 'Hubungi Saya',
    },
    hero: {
      eyebrow: 'SOFTWARE ENGINEER',
      name: 'Qulbi Khutsi Azzumi',
      title: 'Software Engineer',
      tagline: 'Engineering Digital Solutions Through Code, Logic, and Innovation.',
      heading: 'Software Engineer Building Practical Digital Solutions.',
      description:
        'Saya merancang, mengembangkan, dan mengimplementasikan solusi perangkat lunak melalui teknologi modern, praktik rekayasa terstruktur, dan pemecahan masalah berkelanjutan.',
      intro:
        'Saya mahasiswa Teknik Informatika di Politeknik Negeri Malang dengan minat kuat di bidang rekayasa perangkat lunak dan pengembangan aplikasi. Saya menikmati membangun solusi digital fungsional, mengeksplorasi teknologi modern, memecahkan masalah teknis, dan mengembangkan sistem perangkat lunak yang andal.',
      viewProjectsCta: 'Lihat Proyek Saya',
      downloadCvCta: 'Unduh CV',
      cvLink: '/cv',
      email: 'qulbiazzumi29@gmail.com',
      githubUrl: 'https://github.com/qulbiazz',
      linkedinUrl: 'https://www.linkedin.com/in/qulbikhutsiazzumi/',
    },
    about: {
      eyebrow: 'Tentang Saya',
      title: 'Latar Belakang',
      titleAccent: 'Rekayasa',
      paragraphs: [
        'Saya mahasiswa D-IV Teknik Informatika di Politeknik Negeri Malang dengan minat kuat pada rekayasa perangkat lunak dan pengembangan aplikasi. Saya senang membangun solusi digital yang fungsional, mengeksplorasi teknologi modern, dan mengembangkan sistem yang andal.',
        'Dalam berbagai proyek akademik dan kolaboratif, saya terlibat di seluruh siklus pengembangan perangkat lunak—membangun antarmuka web dan mobile yang responsif, mengembangkan layanan backend dan REST API, merancang basis data relasional, mengimplementasikan pipeline machine learning, serta melakukan pengujian perangkat lunak otomatis maupun manual.',
        'Saya mengutamakan arsitektur yang bersih, kode yang mudah dipelihara, kolaborasi tim menggunakan Git dan GitHub, serta pembelajaran berkelanjutan.',
      ],
      pillars: [
        {
          title: 'Pengembangan Web & Mobile Full-Stack',
          desc: 'Membangun aplikasi web dan mobile menggunakan React.js, Next.js, Tailwind CSS, Flutter, Laravel, Node.js, dan FastAPI.',
        },
        {
          title: 'Backend, API & Basis Data',
          desc: 'Merancang skema relasional di MySQL dan PostgreSQL, mengintegrasikan REST API, serta mengelola logika bisnis sisi server.',
        },
        {
          title: 'Machine Learning & Software QA',
          desc: 'Mengimplementasikan pipeline ML Python (OpenCV, Scikit-learn, TF-IDF) dan memverifikasi kualitas sistem dengan Playwright serta Postman.',
        },
      ],
      educationTitle: 'Pendidikan',
      polinema: {
        degree: 'Sarjana Sains Terapan (D-IV) Teknik Informatika',
        school: 'Politeknik Negeri Malang',
        period: '2024 – Sekarang · Semester 6',
        summary: 'IPK: 3.77 / 4.00 · Fokus: Rekayasa Perangkat Lunak & Pengembangan Aplikasi',
        details: [
          'Mata kuliah inti: Penjaminan Mutu Perangkat Lunak (PMPL), Pemrograman Web Lanjut, Analisis & Desain Berorientasi Objek, Manajemen Basis Data, dan Machine Learning.',
          'Kontingen Program Kreativitas Mahasiswa (PKM-KC) Politeknik Negeri Malang 2025.',
          'Menerapkan pengembangan full-stack, integrasi REST API, dan pengujian otomatis pada proyek perangkat lunak berbasis tim (PBL).',
        ],
      },
      smk: {
        degree: 'Rekayasa Perangkat Lunak',
        school: 'SMK Negeri 1 Kepanjen',
        period: '2021 – 2024',
        summary: 'Nilai Akhir: 87.57 / 100.00 · Dasar Pemrograman & Basis Data',
        details: [
          'Mempelajari dasar logika pemrograman, basis data relasional, dan pengembangan aplikasi web/desktop.',
          'Finalis Kompetisi FIKSI Jenjang SMK Tingkat Nasional Tahun 2022 yang diselenggarakan oleh Kemendikbudristek.',
        ],
      },
    },
    skills: {
      eyebrow: 'Kompetensi Teknis',
      title: 'Tech',
      titleAccent: 'Stack',
      subtitle:
        'Bahasa pemrograman, framework, basis data, pustaka machine learning, dan perangkat pengujian yang didukung oleh implementasi proyek nyata.',
      categories: [
        {
          id: 'languages',
          title: 'Programming Languages',
          description: 'Bahasa utama untuk pengembangan web, mobile, backend, ML, dan otomasi pengujian.',
          items: ['PHP', 'JavaScript', 'TypeScript', 'Python', 'Dart'],
        },
        {
          id: 'frontend',
          title: 'Frontend Development',
          description: 'Framework UI modern dan pengembangan aplikasi mobile lintas platform.',
          items: ['React.js', 'Next.js', 'Tailwind CSS', 'Flutter'],
        },
        {
          id: 'backend',
          title: 'Backend Development',
          description: 'Framework sisi server, layanan RESTful, dan arsitektur API.',
          items: ['Laravel', 'Node.js', 'FastAPI', 'REST API'],
        },
        {
          id: 'database',
          title: 'Database',
          description: 'Pemodelan data relasional, query, dan manajemen persistensi.',
          items: ['MySQL', 'PostgreSQL'],
        },
        {
          id: 'ml',
          title: 'Machine Learning',
          description: 'Computer vision, prapemrosesan NLP, ekstraksi fitur, dan algoritma klasifikasi.',
          items: [
            'Scikit-learn',
            'OpenCV',
            'Pandas',
            'NumPy',
            'Feature Extraction',
            'Classification Algorithms',
          ],
        },
        {
          id: 'testing',
          title: 'Software Testing & Engineering Tools',
          description: 'Otomasi pengujian E2E, validasi API, kontrol versi, dan kontainerisasi.',
          items: ['Playwright', 'TypeScript', 'Postman', 'Git', 'GitHub', 'Docker'],
        },
      ],
    },
    projectsSection: {
      eyebrow: 'Karya Rekayasa Perangkat Lunak',
      title: 'Proyek',
      titleAccent: 'Unggulan',
      subtitle:
        'Proyek pilihan di bidang Machine Learning, Pengembangan Web & Mobile Full-Stack, serta Automated Software Testing.',
      filters: {
        all: 'Semua Proyek',
        ml: 'Machine Learning',
        fullstack: 'Full-Stack Web',
        qa: 'Quality Assurance',
      },
      viewDetails: 'Lihat Studi Kasus',
      viewRepo: 'Repositori',
      liveDemo: 'Live Demo',
      overviewLabel: 'Ringkasan',
      problemLabel: 'Rumusan Masalah',
      objectivesLabel: 'Tujuan',
      implementationLabel: 'Implementasi Teknis',
      featuresLabel: 'Fitur Utama',
    },
    experience: {
      eyebrow: 'Pengalaman Teknis',
      title: 'Pengalaman',
      titleAccent: 'Rekayasa Perangkat Lunak',
      subtitle:
        'Aktivitas pengembangan aplikasi web dan mobile, integrasi sistem, basis data, implementasi machine learning, dan pengujian otomatis.',
      tabAll: 'Semua Teknis',
      tabDev: 'Pengembangan Web & Aplikasi',
      tabQa: 'Pengujian & Rekayasa',
      items: [
        {
          id: 1,
          category: 'dev',
          title: 'Kontributor Full-Stack & Integrasi ML (Capstone / PBL)',
          organization: 'Politeknik Negeri Malang — AgeLens',
          period: '2026',
          description:
            'Berkolaborasi membangun aplikasi web multi-layanan yang mengintegrasikan Next.js, REST API Laravel 13, dan layanan machine learning Python FastAPI.',
          bullets: [
            'Mengimplementasikan alur autentikasi, antarmuka verifikasi wajah berbasis kamera, dan integrasi katalog konten terproteksi.',
            'Menghubungkan frontend terpisah, REST API, dan endpoint inferensi ML OpenCV/SVM dengan kebijakan otorisasi sisi server.',
          ],
        },
        {
          id: 2,
          category: 'dev',
          title: 'Pengembang Mobile & Machine Learning (HoaxCheck)',
          organization: 'Proyek Akademik ML & Mobile',
          period: '2025 – 2026',
          description:
            'Membangun aplikasi mobile Flutter bersama pipeline klasifikasi NLP Python untuk mendeteksi potensi teks berita hoaks.',
          bullets: [
            'Mengimplementasikan prapemrosesan teks dan ekstraksi fitur TF-IDF dengan model Logistic Regression dan SVM di Python.',
            'Mengembangkan antarmuka Flutter untuk mengirim klaim teks dan menampilkan hasil klasifikasi.',
          ],
        },
        {
          id: 3,
          category: 'dev',
          title: 'Project Manager & Kontributor Full-Stack (Lokachara)',
          organization: 'Politeknik Negeri Malang — PBL Semester 4',
          period: '2025 – 2026',
          description:
            'Mengoordinasikan pengembangan serta berkontribusi pada platform pemesanan wisata berbasis Laravel 12, PHP, Filament, dan MySQL.',
          bullets: [
            'Mengimplementasikan tampilan Blade & Tailwind CSS responsif yang terhubung dengan controller Laravel dan logika kuota kursi MySQL.',
            'Menjalankan Black Box functional testing terhadap spesifikasi SKPL serta memverifikasi kasus batas dengan PHPUnit.',
          ],
        },
        {
          id: 4,
          category: 'dev',
          title: 'Project Manager & Kontributor Full-Stack (InLET)',
          organization: 'Politeknik Negeri Malang — PBL Semester 3',
          period: '2025',
          description:
            'Memimpin koordinasi sprint dan berkontribusi pada sistem informasi manajemen laboratorium berbasis PHP, PostgreSQL, dan Tailwind CSS.',
          bullets: [
            'Membangun modul portal publik, pengecekan ketersediaan alat via AJAX, alur buku tamu/peminjaman, serta ekspor spreadsheet.',
            'Mengelola Work Breakdown Structure (WBS) dan memverifikasi perbaikan bug hasil Black Box testing.',
          ],
        },
        {
          id: 5,
          category: 'qa',
          title: 'Peneliti Mahasiswa QA Automation (SIAKAD Automated Testing)',
          organization: 'Politeknik Negeri Malang — Penjaminan Mutu Perangkat Lunak',
          period: '2026',
          description:
            'Mengembangkan pengujian end-to-end otomatis lintas browser untuk SIAKAD POLINEMA menggunakan Playwright dan TypeScript.',
          bullets: [
            'Menulis test case otomatis (TC001–TC003) yang dijalankan pada engine Chromium, Firefox, dan WebKit.',
            'Mendokumentasikan hasil eksekusi (7/9 browser runs passed) dan 1 defect locator lintas browser yang dapat direproduksi.',
          ],
        },
        {
          id: 6,
          category: 'dev',
          title: 'Web Developer',
          organization: 'UKM Usaha Mahasiswa & UKM Pendidikan dan Penalaran POLINEMA',
          period: '2025 – 2026',
          description:
            'Membangun dan memelihara portal web organisasi untuk publikasi informasi resmi, jadwal kegiatan, dan arsip ilmiah.',
          bullets: [
            'Menata struktur navigasi dan tata letak responsif agar mudah diakses di perangkat desktop maupun mobile.',
          ],
        },
      ],
    },
    workflow: {
      eyebrow: 'Proses Pengembangan',
      title: 'Alur Kerja',
      titleAccent: 'Engineering',
      subtitle:
        'Pendekatan terstruktur mulai dari analisis kebutuhan, perancangan sistem, implementasi kode, hingga verifikasi kualitas perangkat lunak.',
      steps: [
        {
          step: '01',
          title: 'Requirement Analysis',
          desc: 'Memahami kebutuhan pengguna, spesifikasi fungsional (SKPL), batasan sistem, dan kriteria penerimaan.',
        },
        {
          step: '02',
          title: 'System Analysis & Architecture',
          desc: 'Menentukan modul aplikasi, batas layanan, alur data, dan pemilihan stack teknologi.',
        },
        {
          step: '03',
          title: 'Database Design',
          desc: 'Merancang skema relasional ternormalisasi, foreign key, dan indeks pada MySQL atau PostgreSQL.',
        },
        {
          step: '04',
          title: 'Application Development',
          desc: 'Mengimplementasikan komponen frontend, backend, dan ML secara modular dan bersih.',
        },
        {
          step: '05',
          title: 'API Integration',
          desc: 'Menghubungkan klien frontend, REST API, dan layanan inferensi ML dengan kontrak data yang jelas.',
        },
        {
          step: '06',
          title: 'Testing & Debugging',
          desc: 'Memverifikasi perilaku sistem melalui Black Box testing, validasi Postman API, dan otomasi Playwright E2E.',
        },
        {
          step: '07',
          title: 'Deployment & Maintenance',
          desc: 'Menyiapkan rilis, memantau log sistem, serta melakukan perbaikan bug dan peningkatan berkelanjutan.',
        },
      ],
    },
    footer: {
      eyebrow: 'Hubungi Saya',
      title: "Let's Build Something",
      titleAccent: 'Great Together.',
      desc: 'Saya terbuka untuk peluang software engineering, kolaborasi teknis, magang, maupun proyek di mana saya dapat berkontribusi, belajar, dan berkembang.',
      email: 'Email',
      github: 'GitHub',
      linkedin: 'LinkedIn',
      copied: 'Tersalin ke clipboard!',
      clickToCopy: 'Salin',
      builtWith: 'Dibangun dengan Next.js, TypeScript & Tailwind CSS.',
      rights: '© 2026 Qulbi Khutsi Azzumi. Software Engineer.',
    },
  },
} as const
