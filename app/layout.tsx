import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Mimo AI — Intelligent Assistant',
  description: 'Advanced AI assistant powered by Mimo V2.5 Pro. Chat, code, create, analyze.',
  icons: { icon: '/favicon.ico' },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark">
      <body className="bg-mesh antialiased">{children}</body>
    </html>
  )
}
