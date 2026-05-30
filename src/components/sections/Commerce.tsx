'use client'

import { motion } from 'framer-motion'
import { AnimatedHeading } from '@/components/ui/AnimatedText'
import GlassCard from '@/components/ui/GlassCard'

type Store = {
  name: string
  url?: string
  image: string
  stack: string[]
  results: { label: string; value: string }[]
}

const stores: Store[] = [
  {
    name: 'STORZYY',
    url: 'https://storzyy.com/',
    image: '/assets/images/storzyy.png',
    stack: ['Shopify', 'Liquid', 'Meta Ads', 'GA4', 'Conversion API'],
    results: [
      { label: 'Conversion Rate', value: '+90%' },
      { label: 'Load Time', value: '0.7s' },
      { label: 'Retention', value: 'High' },
      { label: 'Repeat Purchase', value: 'Growth' },
    ],
  },
  {
    name: 'Jupiter World',
    url: 'https://jupiterworld.in',
    image:
      'https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?w=1200&h=900&fit=crop',
    stack: ['Shopify', 'Liquid', 'Meta Ads', 'GA4', 'Conversion Tracking'],
    results: [
      { label: 'Conversion Lift', value: '+90%' },
      { label: 'Load Time', value: '0.7s' },
      { label: 'ROAS', value: 'High' },
    ],
  },
]

export default function Commerce() {
  return (
    <section className="relative py-32 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="text-center mb-20">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-xs uppercase tracking-[0.25em] text-accent-blue font-medium"
          >
            Commerce Experiences
          </motion.span>
          <AnimatedHeading
            text="Designed To Convert"
            className="text-3xl md:text-4xl lg:text-5xl font-display font-bold mt-4 leading-[1.1] tracking-tight"
          />
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-white/45 mt-4 max-w-md mx-auto"
          >
            Designed to convert visitors into customers.
          </motion.p>
        </div>

        <div className="space-y-24">
          {stores.map((store, i) => (
            <StoreRow key={store.name} store={store} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}

function StoreRow({ store, index }: { store: Store; index: number }) {
  const reverse = index % 2 === 1

  const ImageBlock = (
    <motion.a
      href={store.url || '#'}
      {...(store.url
        ? { target: '_blank', rel: 'noopener noreferrer', 'data-cursor': 'OPEN' }
        : { 'data-cursor': 'EXPLORE' })}
      whileHover={{ scale: 1.02 }}
      transition={{ type: 'spring', stiffness: 200, damping: 22 }}
      className="relative block aspect-[4/3] rounded-[24px] overflow-hidden group will-change-transform"
      style={{
        boxShadow:
          '0 25px 60px -15px rgba(58,134,255,0.25), 0 15px 40px rgba(0,0,0,0.4)',
      }}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={store.image}
        alt={store.name}
        loading="lazy"
        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-background/60 to-transparent" />
      {store.url && (
        <div className="absolute top-4 right-4 px-3 py-1.5 rounded-full glass-strong border border-white/10 text-[10px] uppercase tracking-[0.2em] text-white/80 flex items-center gap-1.5">
          Live
          <svg
            className="w-3 h-3"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <path d="M7 17L17 7M17 7H8M17 7v9" />
          </svg>
        </div>
      )}
    </motion.a>
  )

  const InfoBlock = (
    <div>
      <motion.h3
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-3xl md:text-4xl font-display font-bold gradient-text tracking-tight"
      >
        {store.name}
      </motion.h3>

      {store.url && (
        <motion.a
          href={store.url}
          target="_blank"
          rel="noopener noreferrer"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="inline-flex items-center gap-1.5 mt-2 text-xs text-white/45 hover:text-accent-cyan transition-colors"
        >
          {store.url.replace('https://', '').replace(/\/$/, '')}
          <svg
            className="w-3 h-3"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <path d="M7 17L17 7M17 7H8M17 7v9" />
          </svg>
        </motion.a>
      )}

      <div className="mt-6 flex flex-wrap gap-2">
        {store.stack.map((tech, j) => (
          <motion.span
            key={tech}
            initial={{ opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.15 + j * 0.04 }}
            className="px-3 py-1 text-[11px] glass rounded-full text-white/65 border border-white/[0.06]"
          >
            {tech}
          </motion.span>
        ))}
      </div>

      <div
        className={`mt-8 grid gap-3 ${
          store.results.length === 4 ? 'grid-cols-2 md:grid-cols-4' : 'grid-cols-3'
        }`}
      >
        {store.results.map((r, j) => (
          <motion.div
            key={r.label}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 + j * 0.08 }}
          >
            <GlassCard className="p-4 text-center">
              <p className="text-base md:text-lg font-bold gradient-text leading-tight">
                {r.value}
              </p>
              <p className="text-[10px] uppercase tracking-[0.18em] text-white/40 mt-1.5 leading-tight">
                {r.label}
              </p>
            </GlassCard>
          </motion.div>
        ))}
      </div>

      {store.url && (
        <motion.a
          href={store.url}
          target="_blank"
          rel="noopener noreferrer"
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="mt-8 inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-medium text-white"
          style={{
            background: 'linear-gradient(135deg, #9D4EDD, #3A86FF)',
            boxShadow: '0 10px 30px rgba(157,78,221,0.3)',
          }}
        >
          Visit Live Store
          <svg
            className="w-4 h-4"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <path d="M5 12h14M12 5l7 7-7 7" />
          </svg>
        </motion.a>
      )}
    </div>
  )

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-100px' }}
      transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
      className="grid lg:grid-cols-2 gap-10 lg:gap-14 items-center"
    >
      {reverse ? (
        <>
          <div className="order-2 lg:order-1">{InfoBlock}</div>
          <div className="order-1 lg:order-2">{ImageBlock}</div>
        </>
      ) : (
        <>
          <div className="order-1">{ImageBlock}</div>
          <div className="order-2">{InfoBlock}</div>
        </>
      )}
    </motion.div>
  )
}
