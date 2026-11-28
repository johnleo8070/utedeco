import type { Metadata, Viewport } from 'next'
import { DM_Sans, JetBrains_Mono, Plus_Jakarta_Sans } from 'next/font/google'
import { SITE_CONFIG } from '@/lib/site-config'
import { getOrganizationSchema, getWebSiteSchema } from '@/lib/seo'
import { JsonLd } from '@/components/JsonLd'
import './globals.css'

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  variable: '--font-plus-jakarta',
  display: 'swap',
})

const dmSans = DM_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-dm-sans',
  display: 'swap',
})

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-jetbrains-mono',
  display: 'swap',
})

export const metadata: Metadata = {
  title: {
    default: 'UTEDECO Properties | Real Estate, Property Development & Construction in Nigeria',
    template: '%s | UTEDECO Properties',
  },
  description: SITE_CONFIG.description,
  metadataBase: new URL(SITE_CONFIG.url),
  openGraph: {
    title: 'UTEDECO Properties | Real Estate, Property Development & Construction',
    description: SITE_CONFIG.description,
    url: SITE_CONFIG.url,
    siteName: SITE_CONFIG.name,
    locale: 'en_NG',
    images: [
      {
        url: `${SITE_CONFIG.url}/og-image.png`,
        width: 1200,
        height: 630,
        alt: 'UTEDECO Properties — Real Estate, Property Development & Construction',
      },
    ],
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'UTEDECO Properties | Real Estate, Property Development & Construction',
    description: SITE_CONFIG.description,
    images: [`${SITE_CONFIG.url}/og-image.png`],
  },
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/icon-light-32x32.png', type: 'image/png', sizes: '32x32' },
    ],
    apple: '/apple-icon.png',
  },
  keywords: [
    'UTEDECO Properties',
    'real estate Nigeria',
    'Abuja real estate',
    'property development Nigeria',
    'construction services Abuja',
    'property management Nigeria',
    'real estate investment advisory',
  ],
}

export const viewport: Viewport = {
  colorScheme: 'light',
  themeColor: '#0B5D42',
  width: 'device-width',
  initialScale: 1,
  userScalable: true,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      className={`${plusJakarta.variable} ${dmSans.variable} ${jetbrainsMono.variable} scroll-smooth`}
    >
      <body className="antialiased bg-background text-foreground">
        <JsonLd data={getOrganizationSchema()} />
        <JsonLd data={getWebSiteSchema()} />
        {children}
      </body>
    </html>
  )
}
