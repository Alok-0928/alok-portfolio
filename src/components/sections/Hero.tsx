'use client'

import { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence, useMotionValue, useSpring, useTransform } from 'framer-motion'
import MagneticButton from '@/components/ui/MagneticButton'
import {
  ShopifyIcon,
  FacebookIcon,
  CanvaIcon,
  FilmoraIcon,
  PremiereIcon,
  AfterEffectsIcon,
  MetaIcon,
  FigmaIcon,
} from '@/components/ui/BrandIcons'

const rotatingTitles = [
  'Shopify Developer',
  'Video Editor',
  'Meta Ads Expert',
  'UGC Specialist',
  'Creative Strategist',
  'Brand Growth Architect',
]

const trustedBrands = ['Shopify', 'Meta', 'Adobe', 'Figma', 'Canva']

// Icons placed AROUND the sides — never on face/center
type FloatingIconConfig = {
  Icon: React.ComponentType<{ className?: string }>
  name: string
  // Position relative to image container
  x: string
  y: string
  delay: number
  floatY: number
  floatX: number
  size?: 'sm' | 'md' | 'lg'
}

const floatingIcons: FloatingIconConfig[] = [
  { Icon: ShopifyIcon, name: 'Shopify', x: '-22%', y: '6%', delay: 0, floatY: 10, floatX: 4, size: 'lg' },
  { Icon: MetaIcon, name: 'Meta', x: '-26%', y: '34%', delay: 0.4, floatY: -12, floatX: -3, size: 'md' },
  { Icon: FacebookIcon, name: 'Facebook', x: '-18%', y: '62%', delay: 0.8, floatY: 8, floatX: 3, size: 'md' },
  { Icon: CanvaIcon, name: 'Canva', x: '-24%', y: '90%', delay: 1.2, floatY: -10, floatX: -4, size: 'sm' },
  { Icon: PremiereIcon, name: 'Premiere Pro', x: '108%', y: '4%', delay: 0.2, floatY: -10, floatX: -4, size: 'lg' },
  { Icon: AfterEffectsIcon, name: 'After Effects', x: '114%', y: '30%', delay: 0.6, floatY: 12, floatX: 4, size: 'md' },
  { Icon: FigmaIcon, name: 'Figma', x: '110%', y: '56%', delay: 1, floatY: -8, floatX: -3, size: 'md' },
  { Icon: FilmoraIcon, name: 'Filmora', x: '104%', y: '84%', delay: 1.4, floatY: 10, floatX: 3, size: 'sm' },
]

export default function Hero() {
  const [titleIndex, setTitleIndex] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setTitleIndex((prev) => (prev + 1) % rotatingTitles.length)
    }, 2400)
    return () => clearInterval(interval)
  }, [])

  return (
    <section className="relative min-h-screen flex items-center pt-28 pb-20 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 w-full grid lg:grid-cols-[1.1fr_1fr] gap-12 lg:gap-20 items-center">
        {/* Left Content */}
        <div className="relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full glass mb-10"
          >
            <span className="relative flex w-2 h-2">
              <span className="absolute inline-flex w-full h-full rounded-full bg-green-400 opacity-75 animate-ping" />
              <span className="relative inline-flex w-2 h-2 rounded-full bg-green-400" />
            </span>
            <span className="text-[10px] md:text-xs font-medium text-white/70 uppercase tracking-[0.2em]">
              Available for Freelance
            </span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="mb-5 h-7"
          >
            <AnimatePresence mode="wait">
              <motion.p
                key={titleIndex}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                className="text-sm md:text-base font-medium gradient-text"
              >
                {rotatingTitles[titleIndex]}
              </motion.p>
            </AnimatePresence>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="text-4xl sm:text-5xl md:text-6xl lg:text-[64px] xl:text-[76px] font-display font-bold leading-[1.05] tracking-[-0.02em]"
          >
            I Create Digital{' '}
            <span className="gradient-text">Experiences</span>{' '}
            That People Remember.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="mt-7 text-base md:text-[17px] text-white/55 max-w-xl leading-[1.7]"
          >
            I help brands grow through high-converting Shopify experiences, engaging content, Meta campaigns and cinematic visuals.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="mt-10 flex flex-wrap gap-4"
          >
            <MagneticButton>
              <a
                href="#work"
                className="group relative inline-flex items-center gap-2 px-7 py-3.5 rounded-full text-white font-medium text-sm overflow-hidden"
                style={{
                  background: 'linear-gradient(135deg, #9D4EDD, #3A86FF)',
                  boxShadow: '0 10px 40px rgba(157,78,221,0.35), inset 0 1px 0 rgba(255,255,255,0.2)',
                }}
              >
                <span className="relative z-10">View My Work</span>
                <svg className="w-4 h-4 relative z-10 transition-transform group-hover:translate-x-1" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
                <div className="absolute inset-0 bg-gradient-to-r from-accent-blue to-accent-cyan opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </a>
            </MagneticButton>
            <MagneticButton>
              <a
                href="#contact"
                className="inline-flex items-center px-7 py-3.5 rounded-full glass text-white font-medium text-sm hover:bg-white/[0.08] transition-colors border border-white/10"
              >
                Let&apos;s Talk
              </a>
            </MagneticButton>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1 }}
            className="mt-14"
          >
            <p className="text-[10px] text-white/30 uppercase tracking-[0.25em] mb-5">Trusted By</p>
            <div className="flex items-center gap-7 flex-wrap">
              {trustedBrands.map((brand, i) => (
                <motion.span
                  key={brand}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1.1 + i * 0.08 }}
                  className="text-sm text-white/35 font-medium hover:text-white/70 transition-colors"
                >
                  {brand}
                </motion.span>
              ))}
            </div>
          </motion.div>
        </div>

        <ProfileImageBlock />
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 hidden md:flex flex-col items-center gap-2"
      >
        <span className="text-[10px] uppercase tracking-[0.25em] text-white/30">Scroll</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
          className="w-[1px] h-10 bg-gradient-to-b from-white/40 to-transparent"
        />
      </motion.div>
    </section>
  )
}

function ProfileImageBlock() {
  const ref = useRef<HTMLDivElement>(null)
  const x = useMotionValue(0)
  const y = useMotionValue(0)

  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [10, -10]), {
    damping: 25,
    stiffness: 200,
  })
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-10, 10]), {
    damping: 25,
    stiffness: 200,
  })

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return
    const rect = ref.current.getBoundingClientRect()
    x.set((e.clientX - rect.left) / rect.width - 0.5)
    y.set((e.clientY - rect.top) / rect.height - 0.5)
  }

  const handleMouseLeave = () => {
    x.set(0)
    y.set(0)
  }

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.92 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 1.1, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
      className="relative flex items-center justify-center mx-auto w-full max-w-[440px]"
    >
      <div
        ref={ref}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className="relative aspect-[4/5] w-[280px] sm:w-[340px] md:w-[380px] lg:w-[400px]"
        style={{ perspective: 1200 }}
      >
        {/* Soft animated glow */}
        <div className="absolute inset-0 -z-10">
          <motion.div
            animate={{ scale: [1, 1.08, 1], opacity: [0.5, 0.8, 0.5] }}
            transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute inset-[-25%] rounded-full bg-accent-purple/30 blur-[80px]"
          />
          <motion.div
            animate={{ scale: [1.1, 1, 1.1], opacity: [0.3, 0.6, 0.3] }}
            transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute inset-[-15%] rounded-full bg-accent-blue/25 blur-[100px]"
          />
        </div>

        {/* Image card with 3D tilt */}
        <motion.div
          style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
          className="relative w-full h-full will-change-transform"
        >
          <div
            className="relative w-full h-full rounded-[28px] overflow-hidden group"
            style={{
              boxShadow:
                '0 30px 80px -20px rgba(157,78,221,0.4), 0 20px 60px -15px rgba(58,134,255,0.3), inset 0 1px 0 rgba(255,255,255,0.1)',
            }}
          >
            {/* Cinematic gradient overlay */}
            <div className="absolute inset-0 bg-gradient-to-tr from-accent-purple/20 via-transparent to-accent-cyan/15 z-20 mix-blend-overlay pointer-events-none" />
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-background/30 z-20 pointer-events-none" />

            <img
              src="/assets/images/hero.png"
              alt="Alok Panchal"
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
              loading="eager"
            />

            <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/30 to-transparent z-30" />
          </div>

          <div className="absolute inset-[-12px] rounded-[34px] border border-white/[0.06] pointer-events-none" />
          <div className="absolute inset-[-24px] rounded-[40px] border border-white/[0.03] pointer-events-none" />
        </motion.div>

        {/* Floating brand icons around the SIDES */}
        {floatingIcons.map((cfg, i) => (
          <FloatingIcon key={i} {...cfg} />
        ))}
      </div>
    </motion.div>
  )
}

function FloatingIcon({
  Icon,
  name,
  x,
  y,
  delay,
  floatY,
  floatX,
  size = 'md',
}: FloatingIconConfig) {
  const sizeClass =
    size === 'sm' ? 'w-10 h-10 sm:w-11 sm:h-11' : size === 'lg' ? 'w-14 h-14 sm:w-16 sm:h-16' : 'w-12 h-12 sm:w-14 sm:h-14'
  const iconClass =
    size === 'sm' ? 'w-5 h-5 sm:w-5 sm:h-5' : size === 'lg' ? 'w-7 h-7 sm:w-8 sm:h-8' : 'w-6 h-6 sm:w-7 sm:h-7'

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.4 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.8, delay: 0.8 + delay, ease: [0.16, 1, 0.3, 1] }}
      className="absolute z-20"
      style={{ left: x, top: y, transform: 'translate(-50%, -50%)' }}
    >
      <motion.div
        animate={{
          y: [0, floatY, 0],
          x: [0, floatX, 0],
          rotate: [0, floatY > 0 ? 4 : -4, 0],
        }}
        transition={{
          duration: 4 + Math.abs(floatY) * 0.18,
          repeat: Infinity,
          ease: 'easeInOut',
          delay,
        }}
        className="relative will-change-transform"
      >
        <motion.div
          whileHover={{ scale: 1.18, rotate: 0 }}
          transition={{ type: 'spring', stiffness: 280, damping: 15 }}
          className="group relative"
        >
          {/* Glow halo on hover */}
          <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-accent-purple/50 to-accent-cyan/50 blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

          {/* Glass card */}
          <div
            className={`relative ${sizeClass} rounded-2xl flex items-center justify-center`}
            style={{
              background: 'rgba(20,20,25,0.7)',
              backdropFilter: 'blur(20px)',
              border: '1px solid rgba(255,255,255,0.09)',
              boxShadow:
                '0 10px 30px rgba(0,0,0,0.45), inset 0 1px 0 rgba(255,255,255,0.08)',
            }}
          >
            <Icon className={iconClass} />
          </div>

          {/* Tooltip */}
          <div className="absolute -bottom-9 left-1/2 -translate-x-1/2 px-2.5 py-1 rounded-md bg-black/80 backdrop-blur-sm text-[10px] text-white whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none border border-white/10">
            {name}
          </div>
        </motion.div>
      </motion.div>
    </motion.div>
  )
}
