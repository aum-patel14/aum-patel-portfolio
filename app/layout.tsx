import type { Metadata } from 'next'
import { Playfair_Display, Hanken_Grotesk, JetBrains_Mono } from 'next/font/google'
import './globals.css'

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
  weight: ['400', '500', '600', '700'],
  display: 'swap',
})

const hanken = Hanken_Grotesk({
  subsets: ['latin'],
  variable: '--font-hanken',
  weight: ['400', '500', '600', '700'],
  display: 'swap',
})

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-jetbrains',
  weight: ['400', '500', '600'],
  display: 'swap',
})

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://aumpatel.dev'

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: 'Aum Patel | Digital Marketer & Growth Strategist',
  description:
    'Aum Patel — Digital Marketer & Growth Strategist from Vadodara, Gujarat. Bridging data analytics, predictive modeling, technical SEO, and high-ROI performance marketing across Meta and Google.',
  keywords: [
    'Aum Patel',
    'Digital Marketer',
    'Performance Marketing',
    'Growth Strategist',
    'Technical SEO',
    'Marketing Analytics',
    'Conversion Rate Optimization',
    'CRO',
    'Google Ads',
    'Meta Ads',
    'Vadodara',
    'Gujarat',
    'India',
  ],
  authors: [{ name: 'Aum Patel' }],
  creator: 'Aum Patel',
  openGraph: {
    type: 'website',
    title: 'Aum Patel | Digital Marketer & Growth Strategist',
    description:
      'Aum Patel — Digital Marketer & Growth Strategist from Vadodara, Gujarat. Bridging data analytics, predictive modeling, technical SEO, and high-ROI performance marketing.',
    siteName: 'Aum Patel Portfolio',
    locale: 'en_US',
    url: siteUrl,
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Aum Patel | Digital Marketer & Growth Strategist',
    description:
      'Aum Patel — Digital Marketer & Growth Strategist from Vadodara, Gujarat. Bridging data analytics, predictive modeling, technical SEO, and high-ROI performance marketing.',
    creator: '@aumpatel',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  icons: {
    icon: '/favicon.ico',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="dark scroll-smooth">
      <body
        className={`${playfair.variable} ${hanken.variable} ${jetbrainsMono.variable} font-sans antialiased bg-background text-text-primary overflow-x-hidden`}
      >
        {children}
      </body>
    </html>
  )
}
