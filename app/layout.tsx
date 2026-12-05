import type { Metadata, Viewport } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { Navbar } from '@/app/components/Navbar'
import { Footer } from '@/app/components/Footer'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' })

const siteUrl = process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'VRJ Developers and Interiors - Your Trusted Real Estate Partner',
    template: '%s | VRJ Developers and Interiors',
  },
  description: 'Find your dream home with VRJ Developers and Interiors. Browse properties for sale and rent in Bengaluru and Chikkamagaluru. Expert agents, verified listings, and personalized service.',
  keywords: ['real estate', 'property', 'buy', 'rent', 'Bengaluru', 'Chikkamagaluru', 'VRJ Developers and Interiors', 'homes', 'apartments', 'villas'],
  authors: [{ name: 'VRJ Developers and Interiors' }],
  creator: 'VRJ Developers and Interiors',
  publisher: 'VRJ Developers and Interiors',
  robots: 'index, follow',
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: siteUrl,
    siteName: 'VRJ Developers and Interiors',
    title: 'VRJ Developers and Interiors - Your Trusted Real Estate Partner',
    description: 'Find your dream home with VRJ Developers and Interiors. Browse properties for sale and rent in Bengaluru and Chikkamagaluru.',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'VRJ Developers and Interiors',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'VRJ Developers and Interiors - Your Trusted Real Estate Partner',
    description: 'Find your dream home with VRJ Developers and Interiors.',
    images: ['/og-image.jpg'],
  },
  verification: {
    google: 'your-google-verification-code',
  },
}

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#ffffff' },
    { media: '(prefers-color-scheme: dark)', color: '#0f172a' },
  ],
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${inter.variable} antialiased`}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <link rel="manifest" href="/manifest.json" />
      </head>
      <body className="min-h-screen bg-background font-sans antialiased">
        <Navbar />
        <main className="pt-16 lg:pt-20 min-h-screen">{children}</main>
        <Footer />
      </body>
    </html>
  )
}

