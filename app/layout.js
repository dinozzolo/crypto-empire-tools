import './globals.css'

export const metadata = {
  title: 'Crypto Empire Tools — AI-Powered Crypto Trading Toolkit',
  description: '50 battle-tested AI prompts for DeFi, on-chain analysis, whale tracking, tax optimization & more. Pay with crypto.',
  openGraph: {
    title: 'Crypto Empire Tools',
    description: 'AI-Powered Crypto Trading Toolkit — 50 prompts for $49 USDC',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Crypto Empire Tools',
    description: 'AI-Powered Crypto Trading Toolkit',
    creator: '@theprincetoto',
  }
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
