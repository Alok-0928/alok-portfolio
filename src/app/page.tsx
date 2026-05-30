'use client'

import dynamic from 'next/dynamic'
import Navbar from '@/components/layout/Navbar'
import Hero from '@/components/sections/Hero'
import BackgroundEffects from '@/components/effects/BackgroundEffects'

// Lazy load below-the-fold heavy sections for performance
const About = dynamic(() => import('@/components/sections/About'), { ssr: true })
const Services = dynamic(() => import('@/components/sections/Services'), { ssr: true })
const CreativeVault = dynamic(() => import('@/components/sections/CreativeVault'), { ssr: true })
const MotionLab = dynamic(() => import('@/components/sections/MotionLab'), { ssr: true })
const Commerce = dynamic(() => import('@/components/sections/Commerce'), { ssr: true })
const Testimonials = dynamic(() => import('@/components/sections/Testimonials'), { ssr: true })
const Contact = dynamic(() => import('@/components/sections/Contact'), { ssr: true })
const Footer = dynamic(() => import('@/components/layout/Footer'), { ssr: true })

export default function Home() {
  return (
    <main className="relative">
      <BackgroundEffects />
      <Navbar />
      <Hero />
      <About />
      <Services />
      <CreativeVault />
      <MotionLab />
      <Commerce />
      <Testimonials />
      <Contact />
      <Footer />
    </main>
  )
}
