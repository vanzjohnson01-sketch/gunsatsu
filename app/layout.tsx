import type { Metadata, Viewport } from 'next'

import './globals.css'

const WHOP_PIXEL_SCRIPT =
  '!function(w,d,s,u,n,a,b){if(w[n])return;a=w[n]={q:[],t:+new Date,s:[],o:u,track:function(){a.q.push([+new Date].concat([].slice.call(arguments)))},setScope:function(){a.s=[].slice.call(arguments).filter(function(x){return typeof x==="string"});a.q.push([+new Date,"setScope"].concat(a.s))},scope:function(){var c=[].slice.call(arguments);return{track:function(){a.q.push([+new Date].concat([].slice.call(arguments)).concat([{__scope:c}]))}}}};b=d.createElement(s);b.async=1;b.src=u+"/s.js";d.getElementsByTagName(s)[0].parentNode.insertBefore(b,d.getElementsByTagName(s)[0])}(window,document,"script","https://t.whop.tw","whop");whop.setScope("biz_MOtOQenWk4FaU2");whop.track("page");'

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || 'https://gunsatsu.vanzjohnson01.workers.dev',
  ),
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
      <head>
        <script dangerouslySetInnerHTML={{ __html: WHOP_PIXEL_SCRIPT }} />
      </head>
      <body>{children}</body>
    </html>
  )
}
