import type { Metadata, Viewport } from 'next'
import { Inter, Space_Grotesk } from 'next/font/google'
import './globals.css'
import CustomCursor from '@/components/cursor/CustomCursor'
import SmoothScroll from '@/components/providers/SmoothScroll'
import Noise from '@/components/effects/Noise'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-space-grotesk',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Alok Panchal — Creative Director',
  description:
    'I Create Digital Experiences That People Remember. Shopify Developer, Video Editor, Meta Ads Expert, UGC Specialist, Creative Strategist.',
  keywords: [
    'Alok Panchal',
    'Creative Director',
    'Shopify Developer',
    'Video Editor',
    'Meta Ads',
    'UGC',
    'Portfolio',
  ],
  openGraph: {
    title: 'Alok Panchal — Creative Director',
    description: 'I Create Digital Experiences That People Remember.',
    type: 'website',
  },
}

export const viewport: Viewport = {
  themeColor: '#050505',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${inter.variable} ${spaceGrotesk.variable} lenis lenis-smooth`}>
      <body className="bg-background text-white antialiased overflow-x-hidden">
        <CustomCursor />
        <Noise />
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  )
}
