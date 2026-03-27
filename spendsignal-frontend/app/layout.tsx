import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'SpendSignal.ai | Stop Wasting. Start Knowing.',
  description: 'Upload your marketing data. In 15 seconds, know exactly what to STOP, FIX, INVEST in, or OBSERVE — with confidence scores.',
  keywords: ['marketing analytics', 'ad spend optimization', 'marketing ROI', 'PPC optimization'],
  authors: [{ name: 'SpendSignal.ai' }],
  openGraph: {
    title: 'SpendSignal.ai | Stop Wasting. Start Knowing.',
    description: 'You don\'t get a dashboard. You get the answer.',
    url: 'https://spendsignal.ai',
    siteName: 'SpendSignal.ai',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'SpendSignal.ai',
    description: 'You don\'t get a dashboard. You get the answer.',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
      </head>
      <body className="antialiased">
        {children}
      </body>
    </html>
  )
}
