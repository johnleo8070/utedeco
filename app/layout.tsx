import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Utedeco Properties | Premium Real Estate Solutions in Nigeria',
  description: 'Building Value. Creating Opportunities. Developing Communities. Utedeco Properties delivers trusted real estate solutions, property development, and construction services.',
  generator: 'v0.app',
  metadataBase: new URL('https://utedeco-properties.com'),
  openGraph: {
    title: 'Utedeco Properties | Premium Real Estate Solutions',
    description: 'Building Value. Creating Opportunities. Developing Communities.',
    url: 'https://utedeco-properties.com',
    siteName: 'Utedeco Properties',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Utedeco Properties',
      },
    ],
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Utedeco Properties | Premium Real Estate Solutions',
    description: 'Building Value. Creating Opportunities. Developing Communities.',
    images: ['/og-image.png'],
  },
  icons: {
    icon: '/favicon.ico',
    apple: '/apple-icon.png',
  },
  keywords: ['real estate Nigeria', 'property development', 'luxury homes', 'investment', 'construction'],
}

export const viewport: Viewport = {
  colorScheme: 'light',
  themeColor: '#0B6E4F',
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
    <html lang="en" className="scroll-smooth">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'RealEstateAgent',
              name: 'Utedeco Properties',
              image: '/og-image.png',
              description: 'Premium real estate solutions in Nigeria',
              address: {
                '@type': 'PostalAddress',
                streetAddress: 'No. 52, Along 42 Road, Neighbourhood B, FHA Estate, Lugbe, Abuja, Nigeria',
                addressCountry: 'NG',
              },
              telephone: '+2347031045001',
              email: 'utedecoproperties@gmail.com',
              sameAs: [
                'https://utedeco.com',
              ],
            }),
          }}
        />
      </head>
      <body className="antialiased bg-background text-foreground">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
