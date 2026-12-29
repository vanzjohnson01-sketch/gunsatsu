import type { Metadata, Viewport } from 'next'

import './globals.css'

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'https://gunsatsu.pages.dev'),
  title: 'Gunsetsu — Lizandro V. Mamusog · 90s Rough Layout Portfolio',
  description:
    'Lizandro V. Mamusog (Gunsetsu) — Web, AI Film, AI Visuals & Mobile. Custom websites, web applications, and automated review links & QR codes for local shops.',
  openGraph: {
    title: 'Gunsetsu — Lizandro V. Mamusog',
    description:
      'Custom websites and web applications, plus automated review links and QR codes that help local shops capture more customer feedback.',
    type: 'website',
    images: [
      {
        url: '/logo.png',
        width: 2000,
        height: 2000,
        alt: 'Gunsatsu Studio — Lizandro V. Mamusog',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Gunsetsu — Lizandro V. Mamusog',
    description:
      'Custom websites, interactive web applications, and automated review links & QR codes for local shops.',
    images: ['/logo.png'],
  },
  icons: {
    icon: [
      { url: '/logo-icon.png', type: 'image/png' },
      { url: '/logo.png', type: 'image/png' },
    ],
    shortcut: '/logo-icon.png',
    apple: '/logo-icon.png',
  },
}

export const viewport: Viewport = {
  colorScheme: 'light',
  themeColor: '#f0ece1',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
