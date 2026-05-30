'use client'

import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { AnimatedHeading } from '@/components/ui/AnimatedText'
import GlassCard from '@/components/ui/GlassCard'

const stats = [
  { number: '2+', label: 'Years Experience' },
  { number: '25M+', label: 'Content Views' },
  { number: '50+', label: 'Happy Clients' },
  { number: '100+', label: 'Videos Edited' },
]

export default function About() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="about" className="relative py-32 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left - Content */}
          <div ref={ref}>
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-xs uppercase tracking-widest text-accent-purple font-medium"
            >
              About Me
            </motion.span>

            <AnimatedHeading
              text="Not Just Building Websites. Building Brands."
              className="text-3xl md:text-4xl lg:text-5xl font-display font-bold mt-4 leading-tight"
              delay={0.2}
            />

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="mt-8 space-y-4 text-white/50 leading-relaxed"
            >
              <p>
                I don&apos;t simply create pages and campaigns. I craft digital experiences that convert attention into engagement and engagement into growth.
              </p>
              <p>
                From Shopify experiences to visual storytelling and performance strategies, I focus on creating memorable digital ecosystems.
              </p>
            </motion.div>
          </div>

          {/* Right - Stats */}
          <div className="grid grid-cols-2 gap-4">
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 30, scale: 0.9 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 + i * 0.1 }}
              >
                <GlassCard className="p-8 text-center" glowColor={i % 2 === 0 ? 'rgba(157, 78, 221, 0.15)' : 'rgba(58, 134, 255, 0.15)'}>
                  <motion.span
                    initial={{ opacity: 0, scale: 0.5 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.4 + i * 0.1, type: 'spring' }}
                    className="text-3xl md:text-4xl font-display font-bold gradient-text"
                  >
                    {stat.number}
                  </motion.span>
                  <p className="mt-2 text-sm text-white/40">{stat.label}</p>
                </GlassCard>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
