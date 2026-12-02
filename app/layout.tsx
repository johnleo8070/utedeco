import type { Metadata, Viewport } from 'next'
import Script from 'next/script'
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

const googleVerificationToken = process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION?.trim()

export const metadata: Metadata = {
  title: {
    default: 'UTEDECO Global | Real Estate, Development & Investment',
    template: '%s | UTEDECO Global',
  },
  description: SITE_CONFIG.description,
  metadataBase: new URL(SITE_CONFIG.url),
  ...(googleVerificationToken
    ? { verification: { google: googleVerificationToken } }
    : {}),
  openGraph: {
    title: 'UTEDECO Global | Real Estate, Development & Investment',
    description: SITE_CONFIG.description,
    url: SITE_CONFIG.url,
    siteName: SITE_CONFIG.commercialBrand,
    locale: 'en_NG',
    images: [
      {
        url: `${SITE_CONFIG.url}/og-image.png`,
        width: 1200,
        height: 630,
        alt: 'UTEDECO Global Limited — Real Estate, Property Development & Investment Solutions',
      },
    ],
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'UTEDECO Global | Real Estate, Development & Investment',
    description: SITE_CONFIG.description,
    images: [`${SITE_CONFIG.url}/og-image.png`],
  },
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/icon-48x48.png', type: 'image/png', sizes: '48x48' },
      { url: '/icon-192x192.png', type: 'image/png', sizes: '192x192' },
      { url: '/icon-light-32x32.png', type: 'image/png', sizes: '32x32', media: '(prefers-color-scheme: light)' },
      { url: '/icon-dark-32x32.png', type: 'image/png', sizes: '32x32', media: '(prefers-color-scheme: dark)' },
    ],
    shortcut: '/favicon.ico',
    apple: [{ url: '/apple-icon.png', sizes: '180x180', type: 'image/png' }],
  },
  keywords: [
    'UTEDECO Global Limited',
    'UTEDECO Properties',
    'real estate investment Nigeria',
    'Abuja real estate',
    'property development Nigeria',
    'joint venture property development Abuja',
    'construction services Abuja',
    'property management Nigeria',
    'diaspora real estate investment Nigeria',
  ],
}

export const viewport: Viewport = {
  colorScheme: 'light',
  themeColor: '#0B5D42',
  width: 'device-width',
  initialScale: 1,
  userScalable: true,
}

const gaMeasurementId = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID?.trim()
const isValidGaId = gaMeasurementId ? /^G-[A-Z0-9]{6,16}$/i.test(gaMeasurementId) : false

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
        {isValidGaId && (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${gaMeasurementId}`}
              strategy="afterInteractive"
            />
            <Script id="ga4-init" strategy="afterInteractive">
              {`window.dataLayer = window.dataLayer || []; function gtag(){dataLayer.push(arguments);} gtag('js', new Date()); gtag('config', '${gaMeasurementId}');`}
            </Script>
          </>
        )}
      </body>
    </html>
  )
}
