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
  title: 'Qulbi Khutsi Azzumi — Software Quality Assurance Enthusiast',
  description:
    'Portfolio of Qulbi Khutsi Azzumi, an Informatics Engineering student at State Polytechnic of Malang specializing in Software Quality Assurance, Playwright test automation, functional testing, and web development.',
  generator: 'Next.js',
  icons: {
    icon: '/navbar-logo.png',
    apple: '/navbar-logo.png',
  },
  openGraph: {
    title: 'Qulbi Khutsi Azzumi — Software Quality Assurance Enthusiast',
    description:
      'QA testing portfolio featuring Playwright & TypeScript automated testing, Black Box functional testing, bug reports, and full-stack software development projects.',
    type: 'website',
  },
}

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#F9FAFB' },
    { media: '(prefers-color-scheme: dark)', color: '#0a0a0a' },
  ],
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${instrumentSerif.variable}`}
      suppressHydrationWarning
    >
      <body className="font-sans antialiased" suppressHydrationWarning>
        <PortfolioProvider>{children}</PortfolioProvider>
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
