'use client'

import { motion } from 'framer-motion'
import { AnimatedHeading } from '@/components/ui/AnimatedText'
import GlassCard from '@/components/ui/GlassCard'

type Testimonial = {
  quote: string
  name: string
  role: string
  initials?: string
  image?: string
  gradient: string
}

const testimonials: Testimonial[] = [
  {
    quote:
      "Alok elevated our entire brand from a generic Shopify store into a premium, conversion-focused experience. The attention to detail in every section is unmatched. Sales jumped within weeks of launch.",
    name: 'Aarav Sharma',
    role: 'Founder, UrbanCart India',
    initials: 'AS',
    gradient: 'linear-gradient(135deg, #9D4EDD, #3A86FF)',
  },
  {
    quote:
      "Working with Alok felt like adding a creative partner to our team, not hiring a freelancer. His visual storytelling and motion editing took our campaigns to a level we couldn't achieve internally.",
    name: 'Ritika Kapoor',
    role: 'Creative Head, Luxe India',
    initials: 'RK',
    gradient: 'linear-gradient(135deg, #00F5FF, #9D4EDD)',
  },
  {
    quote:
      "Cinematic, sharp, and conversion-focused. Every video and Meta campaign Alok crafted for us hit the mark. He understands brand voice better than most agencies we've worked with.",
    name: 'Marcus Johnson',
    role: 'CEO, Atlas Apparel',
    image:
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop&crop=face',
    gradient: 'linear-gradient(135deg, #3A86FF, #00F5FF)',
  },
]

export default function Testimonials() {
  return (
    <section className="relative py-32 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="text-center mb-20">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-xs uppercase tracking-[0.25em] text-accent-purple font-medium"
          >
            Testimonials
          </motion.span>
          <AnimatedHeading
            text="What Clients Say"
            className="text-3xl md:text-4xl lg:text-5xl font-display font-bold mt-4 leading-[1.1] tracking-tight"
          />
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.7, delay: i * 0.12, ease: [0.16, 1, 0.3, 1] }}
            >
              <GlassCard
                className="p-8 h-full flex flex-col"
                glowColor={
                  i === 0
                    ? 'rgba(157,78,221,0.18)'
                    : i === 1
                      ? 'rgba(0,245,255,0.15)'
                      : 'rgba(58,134,255,0.18)'
                }
              >
                {/* Quote mark */}
                <div className="flex items-start justify-between mb-5">
                  <svg
                    className="w-9 h-9 text-accent-purple/40"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    aria-hidden
                  >
                    <path d="M9 7H5a4 4 0 00-4 4v6h6v-6H4c0-1.1.9-2 2-2h3V7zm10 0h-4a4 4 0 00-4 4v6h6v-6h-3c0-1.1.9-2 2-2h3V7z" />
                  </svg>
                  <div className="flex gap-0.5">
                    {Array.from({ length: 5 }).map((_, idx) => (
                      <svg key={idx} className="w-3.5 h-3.5 text-accent-cyan" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M12 2l3.09 6.26L22 9.27l-5 4.87L18.18 22 12 18.56 5.82 22 7 14.14 2 9.27l6.91-1.01L12 2z" />
                      </svg>
                    ))}
                  </div>
                </div>

                {/* Quote */}
                <p className="text-[15px] text-white/75 leading-[1.7] flex-1">{t.quote}</p>

                {/* Author */}
                <div className="mt-7 pt-6 border-t border-white/[0.06] flex items-center gap-4">
                  {t.image ? (
                    <div className="relative">
                      <img
                        src={t.image}
                        alt={t.name}
                        className="w-12 h-12 rounded-full object-cover"
                      />
                      <span
                        className="absolute inset-0 rounded-full pointer-events-none"
                        style={{ boxShadow: 'inset 0 0 0 1px rgba(255,255,255,0.1)' }}
                      />
                    </div>
                  ) : (
                    <div className="relative">
                      <div
                        className="absolute inset-0 rounded-full blur-md opacity-60"
                        style={{ background: t.gradient }}
                      />
                      <div
                        className="relative w-12 h-12 rounded-full flex items-center justify-center font-bold text-sm"
                        style={{
                          background: t.gradient,
                          boxShadow:
                            'inset 0 1px 0 rgba(255,255,255,0.25), 0 0 0 1px rgba(255,255,255,0.08)',
                        }}
                      >
                        <span className="font-display tracking-tight">{t.initials}</span>
                      </div>
                    </div>
                  )}
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold truncate">{t.name}</p>
                    <p className="text-xs text-white/40 truncate">{t.role}</p>
                  </div>
                </div>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
