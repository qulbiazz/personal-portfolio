import type { Language } from './translations'
import type { QAProject } from './qa-data'
import { getQAProjects, getQAProjectBySlug } from './qa-data'

export interface SoftwareProject {
  slug: string
  order: string
  title: string
  tagline: string
  category: string
  filterGroup: 'ml' | 'fullstack' | 'qa'
  role: string
  period: string
  thumbnail?: string
  overview: string
  problemStatement: string
  objectives: string[]
  solution: string
  technologyStack: string[]
  mainFeatures: string[]
  uiScreenshots: {
    src: string
    caption: string
  }[]
  personalContribution: string[]
  repoUrl?: string
  liveDemoUrl?: string
  liveDemoNote: string
}

// Backward-compatible alias for project detail component
export type FrontendProject = SoftwareProject

const softwareProjectsEn: SoftwareProject[] = [
  {
    slug: 'agelens',
    order: 'PROJECT 01',
    title: 'AgeLens',
    tagline:
      'A face-based age classification application designed to support parental control and age-appropriate content access.',
    category: 'Machine Learning / Web & Mobile Application',
    filterGroup: 'ml',
    role: 'Full-Stack & ML Integration Developer',
    period: '2026 · Semester 5',
    thumbnail: '/doc-project/agelens-overview.jpg',
    overview:
      'AgeLens is a face-based age classification application designed to support parental control and age-appropriate content access. It integrates a Next.js & React frontend, a Laravel 13 REST API backend, and a Python FastAPI machine learning service for facial age estimation.',
    problemStatement:
      'Existing content platforms rely heavily on self-declared birthdates or static profiles, making it difficult for parents to enforce age-appropriate film and content boundaries dynamically.',
    objectives: [
      'Implement a computer vision pipeline using OpenCV and texture descriptors (LBP, BSIF, LPQ) with an SVM classifier to estimate user age groups.',
      'Enforce server-side fail-closed authorization policies (effective_access <= parent_max_access) for child content filtering.',
      'Integrate decoupled frontend, backend REST API, and FastAPI ML inference services.',
    ],
    solution:
      'Built a decoupled architecture connecting a Next.js 16 / React 19 frontend to a Laravel 13 REST API and a Python FastAPI ML service. Facial images are processed with OpenCV, extracted using LBP, BSIF, and LPQ feature descriptors, and classified with SVM.',
    technologyStack: [
      'Python',
      'FastAPI',
      'OpenCV',
      'SVM',
      'LBP',
      'BSIF',
      'LPQ',
      'Next.js',
      'React',
      'TypeScript',
      'Laravel 13',
      'Tailwind CSS',
    ],
    mainFeatures: [
      'Authentication interfaces (/login, /register) with session/CSRF handling and Google OAuth support.',
      'Parent Dashboard to manage child profiles and configure maximum age-category access boundaries.',
      'Child Mode & Camera Age Estimation using live capture or photo upload with multi-face validation guards.',
      'Protected Film Catalog filtered server-side by effective_access and Admin ML Analytics dashboard.',
    ],
    uiScreenshots: [
      {
        src: '/doc-project/agelens-overview.jpg',
        caption: 'AgeLens system pipeline: facial capture, feature extraction, and age-based content policy filtering.',
      },
    ],
    personalContribution: [
      'Implemented login & registration frontend flows and integrated authentication API services (PR #9).',
      'Configured frontend dependencies, camera verification UI pipeline, and verified photo preview with multi-face validation guards.',
      'Built protected film catalog integration with trailer preview and Admin ML visualization charts.',
    ],
    repoUrl: 'https://github.com/qulbiazz/AgeLens',
    liveDemoNote:
      'Academic capstone project run locally across Next.js, Laravel, and FastAPI services; no public live deployment URL is hosted.',
  },
  {
    slug: 'hoaxcheck',
    order: 'PROJECT 02',
    title: 'HoaxCheck',
    tagline:
      'A mobile application that analyzes textual information to identify potentially misleading or hoax content.',
    category: 'Machine Learning / Mobile Application',
    filterGroup: 'ml',
    role: 'Mobile & Machine Learning Developer',
    period: '2025 – 2026',
    thumbnail: '/doc-project/hoaxcheck-mobile.png',
    overview:
      'HoaxCheck is a mobile application built with Flutter and a Python NLP backend that analyzes Indonesian textual news or claims to classify whether content is potentially misleading or hoax.',
    problemStatement:
      'Rapid spread of unverified textual information on messaging and social platforms makes it difficult for everyday users to quickly evaluate the credibility of news snippets.',
    objectives: [
      'Preprocess and vectorize textual inputs using TF-IDF feature extraction.',
      'Train and evaluate supervised text classification models using Logistic Regression and Support Vector Machine (SVM).',
      'Deliver a clean Flutter mobile interface for submitting text claims and viewing classification results.',
    ],
    solution:
      'Implemented a Python NLP classification pipeline combining text preprocessing, TF-IDF vectorization, and Logistic Regression / SVM classifiers, paired with a Flutter mobile client for user input and result display.',
    technologyStack: [
      'Flutter',
      'Dart',
      'Python',
      'TF-IDF',
      'Logistic Regression',
      'SVM',
      'Scikit-learn',
      'Pandas',
    ],
    mainFeatures: [
      'Text input interface in Flutter for submitting news headlines, articles, or forwarded messages.',
      'TF-IDF text vectorization and supervised classification using Logistic Regression and SVM.',
      'Clear classification output indicating potential hoax vs. verified/valid news indicators.',
    ],
    uiScreenshots: [
      {
        src: '/doc-project/hoaxcheck-mobile.png',
        caption: 'HoaxCheck Mobile screens: Home, Hoax Detection input, and Verification History.',
      },
    ],
    personalContribution: [
      'Developed the Flutter mobile application interface and request/response integration.',
      'Implemented text preprocessing, TF-IDF feature extraction, and Logistic Regression & SVM classification workflows in Python.',
    ],
    repoUrl: 'https://github.com/qulbiazz/HoaxCheck',
    liveDemoNote:
      'Academic machine learning & mobile development project; run locally without a public hosted endpoint.',
  },
  {
    slug: 'hoaxcheck-web',
    order: 'PROJECT 02B',
    title: 'HoaxCheck Web (Machine Learning)',
    tagline:
      'A web-based NLP classification application that analyzes Indonesian news text to detect potential hoax content.',
    category: 'Machine Learning / Web Application',
    filterGroup: 'ml',
    role: 'Web & Machine Learning Developer',
    period: '2025 – 2026',
    thumbnail: '/doc-project/hoaxcheck-web.jpg',
    overview:
      'HoaxCheck Web is a web interface paired with a Python NLP classification pipeline that analyzes Indonesian news headlines or claims to classify whether content is potentially misleading or hoax.',
    problemStatement:
      'Verifying suspicious news snippets shared online requires a fast, accessible browser tool backed by an automated text classification model.',
    objectives: [
      'Preprocess Indonesian news text and extract features using TF-IDF vectorization.',
      'Train and serve supervised Logistic Regression and Support Vector Machine (SVM) models via a web API.',
      'Provide a clean browser interface for submitting text claims and inspecting classification predictions.',
    ],
    solution:
      'Connected a web frontend to a Python NLP classification service using TF-IDF feature extraction and Logistic Regression / SVM models.',
    technologyStack: [
      'Python',
      'Scikit-learn',
      'TF-IDF',
      'Logistic Regression',
      'SVM',
      'Pandas',
    ],
    mainFeatures: [
      'Browser-based text submission form for testing news headlines or article excerpts.',
      'Server-side TF-IDF text preprocessing and supervised ML classification.',
      'Clear prediction output distinguishing potential hoax vs. valid news indicators.',
    ],
    uiScreenshots: [
      {
        src: '/doc-project/hoaxcheck-web.jpg',
        caption: 'HoaxCheck Web Studio ML dashboard for live news text verification and model inference.',
      },
    ],
    personalContribution: [
      'Built the text preprocessing pipeline, TF-IDF vectorization, and Logistic Regression & SVM models in Python.',
      'Integrated the web interface with the Python ML classification endpoint.',
    ],
    repoUrl: 'https://github.com/M-Aqilaz/HoaxCheckML',
    liveDemoNote:
      'Academic machine learning & web project; run locally without a public hosted endpoint.',
  },
  {
    slug: 'lokachara',
    order: 'PROJECT 03',
    title: 'Lokachara',
    tagline:
      'A tourism and travel booking platform with booking management and administrative functionality.',
    category: 'Full-Stack Web Application',
    filterGroup: 'fullstack',
    role: 'Project Manager & Full-Stack Contributor',
    period: '2026 · Semester 4 PBL',
    thumbnail: '/doc-project/lokachara-travel.png',
    overview:
      'Lokachara is a web-based tourism travel booking and management platform for East Java destinations (Gunung Bromo, Kawah Ijen, Tumpak Sewu, Gili Ketapang), built with Laravel 12, PHP, Filament, and MySQL.',
    problemStatement:
      'Local travel agencies previously handled tour inquiries and reservations manually over chat, leading to slow response times, unclear itinerary details, and frequent scheduling errors around remaining seat quotas.',
    objectives: [
      'Digitize destination catalogs, departure schedules, and real-time remaining seat availability.',
      'Provide a structured guest checkout flow with conditional validation and automated HTML booking invoices.',
      'Equip administrators with a Filament backoffice for managing destinations, schedules, bookings, and promo codes.',
    ],
    solution:
      'Developed a full-stack Laravel 12 application with Blade & Tailwind CSS on the public storefront, Filament v4 for the admin panel, and a relational MySQL database managing schedules, seat quotas, and transactions.',
    technologyStack: [
      'Laravel 12',
      'PHP',
      'Filament',
      'MySQL',
      'Tailwind CSS',
      'JavaScript',
      'Blade',
      'Database Management',
    ],
    mainFeatures: [
      'Responsive destination catalog and detail pages (/destinasi/{id}) with day-by-day itineraries and pricing.',
      'Real-time departure schedule and remaining seat availability indicators before reservation.',
      'Interactive guest checkout form (/booking/{jadwal}) with dynamic participant fields, conditional Gunung Bromo pickup validation, and promo code support.',
      'Automated HTML invoice view & download (/bookings/{booking}/invoice) plus Filament admin management.',
    ],
    uiScreenshots: [
      {
        src: '/doc-project/lokachara-travel.png',
        caption: 'Lokachara landing page hero, navigation bar, and East Java destination catalog.',
      },
    ],
    personalContribution: [
      'Implemented and refined frontend UI components including the navbar, destination cards, hero layout, and responsive fixes.',
      'Conducted Black Box functional testing against SKPL requirements and verified boundary cases with PHPUnit feature checks.',
      'Coordinated project milestones, SKPL documentation, and integration alignment between frontend views and Laravel backend controllers.',
    ],
    repoUrl: 'https://github.com/qulbiazz/trip_web',
    liveDemoNote:
      'Academic PBL project run locally via Laragon; no public live deployment URL is hosted.',
  },
  {
    slug: 'inlet',
    order: 'PROJECT 04',
    title: 'InLET',
    tagline:
      'A laboratory profile and information management system with borrowing and guestbook functionality.',
    category: 'Full-Stack Web Application',
    filterGroup: 'fullstack',
    role: 'Project Manager & Full-Stack Contributor',
    period: '2025 · Semester 3 PBL',
    thumbnail: '/doc-project/inlet-profile.png',
    overview:
      'InLET POLINEMA is a web-based laboratory profile and information management system built with PHP, PostgreSQL, and Tailwind CSS. It pairs a public-facing research showcase portal with an authenticated admin dashboard for managing lab equipment borrowing, guestbook/attendance logs, and publications.',
    problemStatement:
      'The Information and Learning Engineering Technology (InLET) Laboratory lacked a centralized digital portal to publish research outputs, display lab facilities, and manage student attendance or equipment borrowing.',
    objectives: [
      'Provide a public portal showcasing lab profile, research activities, products, team directory, and gallery.',
      'Digitize equipment borrowing, room availability checks, and visitor/student guestbook records.',
      'Build an internal admin dashboard with PostgreSQL persistence and spreadsheet export.',
    ],
    solution:
      'Developed a modular PHP & PostgreSQL (PDO) web application styled with Tailwind CSS, featuring interactive AJAX availability checks, guestbook & borrowing forms, and an admin backoffice with PhpSpreadsheet export.',
    technologyStack: [
      'PHP',
      'PostgreSQL',
      'Tailwind CSS',
      'JavaScript',
      'AJAX',
      'HTML5',
      'PhpSpreadsheet',
    ],
    mainFeatures: [
      'Responsive public portal showcasing lab profile, research activities, products, team directory, news, and gallery.',
      'Equipment borrowing workflow, guestbook/attendance logging, and interactive availability checks via AJAX.',
      'Admin backoffice dashboard for CRUD management of carousel banners, research entries, borrowing/attendance logs, and spreadsheet exports.',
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
      'Contributed frontend styling, export-to-spreadsheet UI/styling features, and image optimizer helper integration.',
      'Managed Work Breakdown Structure (WBS), sprint coordination, and Black Box bug fixing verification.',
    ],
    repoUrl: 'https://github.com/qulbiazz/KEL6_PBL_LAB_IS',
    liveDemoNote:
      'Academic PBL project built for local/campus hosting; no public live URL is active.',
  },
]

const softwareProjectsId: SoftwareProject[] = [
  {
    ...softwareProjectsEn[0],
    role: 'Pengembang Full-Stack & Integrasi ML',
    tagline:
      'Aplikasi klasifikasi usia berbasis wajah untuk mendukung kontrol orang tua dan akses konten sesuai usia.',
    overview:
      'AgeLens adalah aplikasi klasifikasi usia berbasis wajah untuk mendukung kontrol orang tua dan akses konten sesuai usia. Sistem ini mengintegrasikan frontend Next.js & React, backend REST API Laravel 13, serta layanan machine learning Python FastAPI.',
    problemStatement:
      'Platform konten konvensional umumnya hanya mengandalkan input tanggal lahir statis sehingga orang tua kesulitan membatasi akses tontonan sesuai kategori usia secara dinamis.',
    objectives: [
      'Mengimplementasikan pipeline computer vision menggunakan OpenCV dan ekstraksi fitur tekstur (LBP, BSIF, LPQ) dengan klasifikasi SVM untuk estimasi kelompok usia.',
      'Menerapkan kebijakan otorisasi fail-closed di sisi server (effective_access <= parent_max_access) untuk penyaringan konten anak.',
      'Mengintegrasikan frontend terpisah, REST API backend, dan layanan inferensi ML FastAPI.',
    ],
    solution:
      'Membangun arsitektur terpisah yang menghubungkan frontend Next.js 16 / React 19 dengan REST API Laravel 13 dan layanan ML Python FastAPI. Citra wajah diproses dengan OpenCV, diekstrak menggunakan deskriptor LBP, BSIF, dan LPQ, lalu diklasifikasikan menggunakan SVM.',
    mainFeatures: [
      'Antarmuka autentikasi (/login, /register) dengan pengelolaan sesi/CSRF dan dukungan Google OAuth.',
      'Dasbor Orang Tua untuk mengelola profil anak dan batas kategori usia maksimal.',
      'Mode Anak & Estimasi Usia Kamera menggunakan tangkapan langsung atau unggah foto dengan validasi multi-wajah.',
      'Katalog Film Terproteksi yang difilter di sisi server berdasarkan effective_access serta dasbor Admin ML Analytics.',
    ],
    uiScreenshots: [
      {
        src: '/doc-project/agelens-overview.jpg',
        caption: 'Alur sistem AgeLens: pemindaian wajah, ekstraksi fitur, dan penyaringan konten berbasis kategori usia.',
      },
    ],
    personalContribution: [
      'Mengimplementasikan antarmuka login & registrasi serta menghubungkan service API autentikasi (PR #9).',
      'Mengonfigurasi dependensi frontend, pipeline UI verifikasi kamera, pratinjau foto terverifikasi, serta validasi multi-wajah.',
      'Membangun integrasi katalog film terproteksi dengan pratinjau trailer dan visualisasi analitik ML pada dasbor admin.',
    ],
    liveDemoNote:
      'Proyek akademik yang dijalankan secara lokal pada layanan Next.js, Laravel, dan FastAPI; belum di-deploy ke domain publik.',
  },
  {
    ...softwareProjectsEn[1],
    role: 'Pengembang Mobile & Machine Learning',
    tagline:
      'Aplikasi mobile yang menganalisis informasi tekstual untuk mengidentifikasi potensi konten menyesatkan atau hoaks.',
    overview:
      'HoaxCheck adalah aplikasi mobile berbasis Flutter dan backend NLP Python yang menganalisis berita atau klaim teks berbahasa Indonesia untuk mengklasifikasikan potensi konten menyesatkan atau hoaks.',
    problemStatement:
      'Penyebaran informasi teks yang belum terverifikasi di platform pesan dan media sosial menyulitkan pengguna untuk menilai kredibilitas potongan berita secara cepat.',
    objectives: [
      'Melakukan prapemrosesan dan vektorisasi teks menggunakan ekstraksi fitur TF-IDF.',
      'Melatih dan mengevaluasi model klasifikasi teks terawasi menggunakan Logistic Regression dan Support Vector Machine (SVM).',
      'Menyediakan antarmuka mobile Flutter yang bersih untuk mengirim teks klaim dan melihat hasil klasifikasi.',
    ],
    solution:
      'Mengimplementasikan pipeline klasifikasi NLP Python yang menggabungkan prapemrosesan teks, vektorisasi TF-IDF, dan model Logistic Regression / SVM, dipadukan dengan aplikasi mobile Flutter.',
    mainFeatures: [
      'Antarmuka input teks pada Flutter untuk mengirim judul berita, artikel, atau pesan berantai.',
      'Vektorisasi teks TF-IDF dan klasifikasi terawasi menggunakan Logistic Regression dan SVM.',
      'Keluaran klasifikasi yang jelas untuk mengindikasikan potensi hoaks atau informasi valid.',
    ],
    personalContribution: [
      'Mengembangkan antarmuka aplikasi mobile Flutter serta integrasi request/response.',
      'Mengimplementasikan prapemrosesan teks, ekstraksi fitur TF-IDF, dan alur klasifikasi Logistic Regression & SVM di Python.',
    ],
    liveDemoNote:
      'Proyek akademik machine learning & pengembangan mobile; dijalankan secara lokal tanpa endpoint publik.',
  },
  {
    ...softwareProjectsEn[2],
    role: 'Pengembang Web & Machine Learning',
    tagline:
      'Aplikasi web klasifikasi NLP yang menganalisis teks berita berbahasa Indonesia untuk mendeteksi potensi hoaks.',
    overview:
      'HoaxCheck Web adalah antarmuka web yang terhubung dengan pipeline klasifikasi NLP Python untuk menganalisis judul atau klaim berita berbahasa Indonesia dan mendeteksi potensi konten hoaks.',
    problemStatement:
      'Memverifikasi potongan berita mencurigakan yang beredar online membutuhkan alat berbasis browser yang cepat dan didukung model klasifikasi teks otomatis.',
    objectives: [
      'Melakukan prapemrosesan teks berita Indonesia dan ekstraksi fitur menggunakan vektorisasi TF-IDF.',
      'Melatih serta menyajikan model Logistic Regression dan Support Vector Machine (SVM) melalui API web.',
      'Menyediakan antarmuka browser yang ringkas untuk mengirim teks klaim dan melihat hasil prediksi.',
    ],
    solution:
      'Menghubungkan frontend web dengan layanan klasifikasi NLP Python menggunakan ekstraksi fitur TF-IDF dan model Logistic Regression / SVM.',
    mainFeatures: [
      'Form input berbasis browser untuk menguji judul berita atau kutipan artikel.',
      'Prapemrosesan teks TF-IDF dan klasifikasi ML terawasi di sisi server.',
      'Keluaran prediksi yang jelas untuk membedakan indikasi hoaks dan berita valid.',
    ],
    personalContribution: [
      'Membangun pipeline prapemrosesan teks, vektorisasi TF-IDF, dan model Logistic Regression & SVM di Python.',
      'Mengintegrasikan antarmuka web dengan endpoint klasifikasi ML Python.',
    ],
    liveDemoNote:
      'Proyek akademik machine learning & web; dijalankan secara lokal tanpa endpoint publik.',
  },
  {
    ...softwareProjectsEn[3],
    role: 'Project Manager & Kontributor Full-Stack',
    tagline:
      'Platform pemesanan wisata dan travel dengan manajemen pemesanan serta fungsionalitas administratif.',
    overview:
      'Lokachara adalah platform pemesanan dan manajemen travel wisata Jawa Timur (Gunung Bromo, Kawah Ijen, Tumpak Sewu, Gili Ketapang) yang dibangun menggunakan Laravel 12, PHP, Filament, dan MySQL.',
    problemStatement:
      'Agen travel lokal sebelumnya mengelola pemesanan secara manual lewat aplikasi pesan singkat, sehingga respons lambat, detail itinerary kurang terstruktur, dan rentan kesalahan pencatatan kuota kursi.',
    objectives: [
      'Mendigitalkan katalog destinasi, jadwal keberangkatan, dan ketersediaan sisa kursi secara real-time.',
      'Menyediakan alur guest checkout terstruktur dengan validasi kondisional dan invoice HTML otomatis.',
      'Menyediakan panel admin Filament untuk mengelola destinasi, jadwal, pemesanan, dan kode promo.',
    ],
    solution:
      'Mengembangkan aplikasi full-stack Laravel 12 dengan Blade & Tailwind CSS pada sisi publik, Filament v4 untuk panel admin, serta basis data relasional MySQL untuk mengelola jadwal, kuota kursi, dan transaksi.',
    mainFeatures: [
      'Katalog destinasi responsif dan halaman detail (/destinasi/{id}) lengkap dengan itinerary dan harga.',
      'Penampil jadwal keberangkatan dan sisa kursi secara real-time sebelum pemesanan.',
      'Formulir guest checkout (/booking/{jadwal}) dengan input anggota dinamis, validasi alamat jemput khusus Gunung Bromo, dan kode promo.',
      'Halaman invoice HTML yang dapat diunduh (/bookings/{booking}/invoice) serta manajemen admin Filament.',
    ],
    uiScreenshots: [
      {
        src: '/doc-project/lokachara-travel.png',
        caption: 'Halaman utama, navbar, dan katalog destinasi wisata Lokachara.',
      },
    ],
    personalContribution: [
      'Mengimplementasikan dan menyempurnakan komponen UI frontend termasuk navbar, kartu destinasi, hero layout, dan perbaikan responsif.',
      'Melakukan Black Box functional testing terhadap dokumen SKPL dan memverifikasi kasus batas dengan PHPUnit feature checks.',
      'Mengoordinasikan milestone proyek, dokumen SKPL, dan keselarasan integrasi antara view frontend dan controller Laravel.',
    ],
    liveDemoNote:
      'Proyek PBL akademik yang dijalankan di server lokal Laragon; tidak ada URL live demo publik.',
  },
  {
    ...softwareProjectsEn[4],
    role: 'Project Manager & Kontributor Full-Stack',
    tagline:
      'Sistem informasi dan profil laboratorium dengan fungsionalitas peminjaman alat dan buku tamu.',
    overview:
      'InLET POLINEMA adalah sistem manajemen informasi dan profil laboratorium berbasis web menggunakan PHP, PostgreSQL, dan Tailwind CSS. Sistem ini memadukan portal etalase riset publik dengan dasbor admin untuk peminjaman alat, buku tamu/presensi, dan publikasi.',
    problemStatement:
      'Laboratorium Information and Learning Engineering Technology (InLET) membutuhkan portal terpusat untuk mempublikasikan karya riset, profil tim, fasilitas lab, serta mendigitalkan peminjaman alat dan buku tamu.',
    objectives: [
      'Menyediakan portal publik untuk profil lab, aktivitas riset, produk, daftar tim, dan galeri.',
      'Mendigitalkan peminjaman alat, pengecekan ketersediaan ruang, serta pencatatan buku tamu/presensi.',
      'Membangun dasbor admin internal dengan persistensi PostgreSQL dan ekspor spreadsheet.',
    ],
    solution:
      'Mengembangkan aplikasi web modular PHP & PostgreSQL (PDO) dengan Tailwind CSS, dilengkapi pengecekan ketersediaan berbasis AJAX, formulir buku tamu & peminjaman, serta backoffice admin dengan ekspor PhpSpreadsheet.',
    mainFeatures: [
      'Portal publik responsif untuk profil lab, aktivitas riset, katalog produk, daftar tim, berita, dan galeri.',
      'Alur peminjaman alat, pencatatan buku tamu/presensi, dan pengecekan ketersediaan via AJAX.',
      'Dasbor backoffice admin untuk CRUD banner carousel, portofolio riset, log peminjaman/presensi, dan ekspor spreadsheet.',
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
      'Berkontribusi pada styling frontend, fitur ekspor spreadsheet, serta integrasi image optimizer helper.',
      'Mengelola Work Breakdown Structure (WBS), koordinasi sprint tim, serta verifikasi perbaikan bug Black Box testing.',
    ],
    liveDemoNote:
      'Proyek PBL akademik untuk lingkungan lokal/kampus; tidak ada URL live demo publik yang aktif.',
  },
]

export function getSoftwareProjects(lang: Language): SoftwareProject[] {
  return lang === 'id' ? softwareProjectsId : softwareProjectsEn
}

// Backward-compatible alias
export function getFrontendProjects(lang: Language): SoftwareProject[] {
  return getSoftwareProjects(lang)
}

export function getFrontendProjectBySlug(
  slug: string,
  lang: Language
): SoftwareProject | undefined {
  return getSoftwareProjects(lang).find((p) => p.slug === slug)
}

export type UnifiedProject =
  | { kind: 'frontend'; data: SoftwareProject }
  | { kind: 'qa'; data: QAProject }

export function getAllProjectSlugs(): string[] {
  return [
    ...softwareProjectsEn.map((p) => p.slug),
    ...getQAProjects('en').map((p) => p.slug),
  ]
}

export function getProjectBySlug(
  slug: string,
  lang: Language
): UnifiedProject | undefined {
  const sw = getFrontendProjectBySlug(slug, lang)
  if (sw) return { kind: 'frontend', data: sw }

  const qa = getQAProjectBySlug(slug, lang)
  if (qa) return { kind: 'qa', data: qa }

  return undefined
}
