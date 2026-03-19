import './globals.css'
import { Analytics } from '@vercel/analytics/react'

export const metadata = {
  title: 'Crypto Empire Agent Suite — AI Agents for Solana Traders',
  description: '5 autonomous AI agents tracking smart money, detecting rug pulls, and finding alpha on Solana 24/7. Free to start. Pay with any crypto.',
  openGraph: {
    title: 'Crypto Empire Agent Suite — AI Agents for Solana Traders',
    description: '5 autonomous AI agents tracking smart money, detecting rug pulls, and finding alpha on Solana 24/7. Free to start.',
    type: 'website',
    url: 'https://crypto-empire-site.vercel.app',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Crypto Empire Agent Suite — 5 AI Agents for Solana',
      }
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Crypto Empire Agent Suite — AI Agents for Solana Traders',
    description: '5 AI agents tracking smart money, detecting rugs & finding alpha 24/7. Free to start.',
    creator: '@theprincetoto',
    images: ['/og-image.png'],
  },
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: 'https://crypto-empire-site.vercel.app',
  },
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" href="/favicon.ico" />
        <meta name="theme-color" content="#0a0a0f" />
      </head>
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
