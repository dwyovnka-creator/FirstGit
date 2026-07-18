import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Inter, Playfair_Display } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter', display: 'swap' })
const playfair = Playfair_Display({ subsets: ['latin'], variable: '--font-playfair', display: 'swap' })

export const metadata: Metadata = {
  title: 'YOUTUBE — Organisasi Pers MA Nurul Jadid',
  description: 'Portal resmi YOUTUBE, organisasi pers MA Nurul Jadid yang meliput berita sekolah, kegiatan asrama, prestasi siswa, dan dokumentasi madrasah.',
  generator: 'v0.app',
  keywords: ['YOUTUBE MA Nurul Jadid', 'pers madrasah', 'berita sekolah', 'dokumentasi asrama', 'MA Nurul Jadid'],
  openGraph: {
    title: 'YOUTUBE — Organisasi Pers MA Nurul Jadid',
    description: 'Mengabarkan kegiatan sekolah dan asrama melalui jurnalisme siswa yang informatif, kreatif, dan bertanggung jawab.',
    locale: 'id_ID',
    type: 'website',
    images: ['/youtube-hero.png'],
  },
}

export const viewport: Viewport = {
  colorScheme: 'dark',
  themeColor: '#0a0a09',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="id" className={`${inter.variable} ${playfair.variable} bg-background`}>
      <body className="antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
