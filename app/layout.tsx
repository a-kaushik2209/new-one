import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Aryan Kaushik - Developer & Programmer',
  description: 'Passionate developer and programmer with expertise in web development and programming languages. Currently pursuing B.Tech in Information Technology.',
  keywords: 'developer, programmer, web development, full-stack, React, Next.js, TypeScript',
  authors: [{ name: 'Aryan Kaushik' }],
  viewport: 'width=device-width, initial-scale=1',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.className} bg-black text-white`}>
        {children}
      </body>
    </html>
  )
}