import type { Metadata } from 'next'
import localFont from 'next/font/local'
import { Analytics } from '@vercel/analytics/next'
import { SpeedInsights } from '@vercel/speed-insights/next'
import { siteContent } from '@/content/site'
import './globals.css'
import './print.css'

const manrope = localFont({
  src: './fonts/manrope.woff2',
  weight: '200 800',
  display: 'swap',
  variable: '--font-interface',
})

const dmMono = localFont({
  src: './fonts/dm-mono.woff2',
  weight: '400',
  display: 'swap',
  variable: '--font-metadata',
  preload: false,
})

// oxlint-disable-next-line react/only-export-components -- Next.js reads metadata from its layout.
export const metadata: Metadata = {
  title: siteContent.metadata.title,
  description: siteContent.metadata.description,
  icons: { icon: { url: '/favicon.svg?v=4', type: 'image/svg+xml' } },
}

// Restore the chosen sky before first paint, even on a slow connection.
const restoreTheme = `try { if (localStorage.getItem('portfolio:theme') === 'light') document.documentElement.dataset.theme = 'light' } catch {}`

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${manrope.variable} ${dmMono.variable}`} suppressHydrationWarning>
      <head><script dangerouslySetInnerHTML={{ __html: restoreTheme }} /></head>
      <body id="top">
        {children}
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  )
}
