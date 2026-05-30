'use client'

import { motion } from 'framer-motion'
import { AnimatedHeading } from '@/components/ui/AnimatedText'
import GlassCard from '@/components/ui/GlassCard'

const services = [
  {
    title: 'Shopify Development',
    icon: '🛍️',
    features: ['Store setup', 'Custom sections', 'Landing pages', 'Responsive design', 'Speed optimization'],
    gradient: 'from-accent-purple to-accent-blue',
  },
  {
    title: 'Video Editing',
    icon: '🎬',
    features: ['Short form editing', 'Transitions', 'Motion graphics', 'Reels', 'YouTube editing'],
    gradient: 'from-accent-blue to-accent-cyan',
  },
  {
    title: 'Meta Ads',
    icon: '📈',
    features: ['Campaign setup', 'Audience targeting', 'Performance optimization', 'Strategy'],
    gradient: 'from-accent-cyan to-accent-purple',
  },
  {
    title: 'UGC Content',
    icon: '📱',
    features: ['Product storytelling', 'Hooks', 'Creative concepts', 'Brand content'],
    gradient: 'from-accent-purple to-accent-cyan',
  },
]

export default function Services() {
  return (
    <section id="services" className="relative py-32 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-20">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-xs uppercase tracking-widest text-accent-purple font-medium"
          >
            Services
          </motion.span>
          <AnimatedHeading
            text="What I Bring To The Table"
            className="text-3xl md:text-4xl lg:text-5xl font-display font-bold mt-4"
            delay={0.1}
          />
        </div>

        {/* Service Cards */}
        <div className="grid md:grid-cols-2 gap-6">
          {services.map((service, i) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.15 }}
            >
              <GlassCard className="p-8 h-full group" glowColor={i % 2 === 0 ? 'rgba(157, 78, 221, 0.1)' : 'rgba(58, 134, 255, 0.1)'}>
                <div className="flex items-start justify-between mb-6">
                  <div>
                    <span className="text-3xl">{service.icon}</span>
                    <h3 className="text-xl font-display font-bold mt-3 group-hover:gradient-text transition-all duration-300">
                      {service.title}
                    </h3>
                  </div>
                  <div className={`w-12 h-12 rounded-full bg-gradient-to-r ${service.gradient} opacity-20 group-hover:opacity-40 transition-opacity blur-xl`} />
                </div>

                <ul className="space-y-3">
                  {service.features.map((feature, j) => (
                    <motion.li
                      key={feature}
                      initial={{ opacity: 0, x: -10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.3 + j * 0.05 }}
                      className="flex items-center gap-3 text-sm text-white/50"
                    >
                      <span className={`w-1.5 h-1.5 rounded-full bg-gradient-to-r ${service.gradient}`} />
                      {feature}
                    </motion.li>
                  ))}
                </ul>

                {/* Bottom gradient line */}
                <div className={`absolute bottom-0 left-0 right-0 h-[1px] bg-gradient-to-r ${service.gradient} opacity-0 group-hover:opacity-50 transition-opacity duration-500`} />
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
