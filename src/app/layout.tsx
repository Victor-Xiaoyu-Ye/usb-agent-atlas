import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'USB Agent Atlas | Frontier Hardware Intelligence',
  description: 'A research atlas and venture operating room for USB-based computer-control hardware agents. Exploring the frontier of AI-human interface devices.',
  keywords: ['USB', 'HID', 'AI Agent', 'Computer Use', 'Hardware', 'Deep Tech', 'Venture'],
  authors: [{ name: 'USB Agent Atlas' }],
  openGraph: {
    title: 'USB Agent Atlas',
    description: 'Frontier Hardware Intelligence for AI Computer Control',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="dark">
      <body className="min-h-screen bg-ink-950 text-ink-100 antialiased">
        {children}
      </body>
    </html>
  )
}
