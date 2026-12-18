import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Geist, Geist_Mono, Instrument_Serif } from 'next/font/google'
import './globals.css'
import { PortfolioProvider } from '@/components/ui/portfolio-context'

const geistSans = Geist({ variable: '--font-geist-sans', subsets: ['latin'] })
const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
})
const instrumentSerif = Instrument_Serif({
  variable: '--font-instrument-serif',
  subsets: ['latin'],
  weight: '400',
  style: ['normal', 'italic'],
})

export const metadata: Metadata = {
  title: 'Qulbi Khutsi Azzumi | Software Engineer',
  description:
    'Portofolio Software Engineer Qulbi Khutsi Azzumi, mahasiswa Teknik Informatika di Politeknik Negeri Malang yang membangun aplikasi web dan mobile full-stack, sistem machine learning, serta pengujian perangkat lunak otomatis.',
  generator: 'Next.js',
  icons: {
    icon: '/navbar-logo.png',
    apple: '/navbar-logo.png',
  },
  openGraph: {
    title: 'Qulbi Khutsi Azzumi | Software Engineer',
    description:
      'Membangun aplikasi web yang andal dengan teknologi modern: pengembangan full-stack, machine learning, dan penjaminan mutu perangkat lunak.',
    type: 'website',
  },
}

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#FAF8F5' },
    { media: '(prefers-color-scheme: dark)', color: '#121211' },
  ],
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="id"
      className={`${geistSans.variable} ${geistMono.variable} ${instrumentSerif.variable}`}
      suppressHydrationWarning
    >
      <body className="font-sans antialiased" suppressHydrationWarning>
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:px-4 focus:py-2 focus:rounded-md focus:bg-primary focus:text-primary-foreground focus:text-sm focus:font-medium"
        >
          Langsung ke konten utama
        </a>
        <PortfolioProvider>{children}</PortfolioProvider>
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
