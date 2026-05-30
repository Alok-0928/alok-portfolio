'use client'

import { useEffect, useRef, useState } from 'react'
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'

export type Reel = {
  src: string
  title: string
  duration: string
  category: string
  description?: string
}

export default function ReelCard({
  reel,
  index,
  onOpen,
}: {
  reel: Reel
  index: number
  onOpen: (reel: Reel) => void
}) {
  const cardRef = useRef<HTMLDivElement>(null)
  const videoRef = useRef<HTMLVideoElement>(null)
  const [hovered, setHovered] = useState(false)
  const [isVisible, setIsVisible] = useState(false)
  const [isLoaded, setIsLoaded] = useState(false)

  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [5, -5]), {
    damping: 24,
    stiffness: 220,
  })
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-5, 5]), {
    damping: 24,
    stiffness: 220,
  })

  useEffect(() => {
    if (!cardRef.current) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting)
        if (videoRef.current && !entry.isIntersecting) {
          videoRef.current.pause()
        }
      },
      { rootMargin: '300px', threshold: 0.05 }
    )
    observer.observe(cardRef.current)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const v = videoRef.current
    if (!v) return
    if (hovered && isVisible) {
      v.muted = true
      v.currentTime = 0
      v.play().catch(() => {})
    } else {
      v.pause()
    }
  }, [hovered, isVisible])

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return
    const rect = cardRef.current.getBoundingClientRect()
    x.set((e.clientX - rect.left) / rect.width - 0.5)
    y.set((e.clientY - rect.top) / rect.height - 0.5)
  }

  const handleLeave = () => {
    x.set(0)
    y.set(0)
    setHovered(false)
  }

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={handleLeave}
      onClick={() => onOpen(reel)}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.7, delay: index * 0.05, ease: [0.16, 1, 0.3, 1] }}
      data-cursor="WATCH"
      data-cursor-type="video"
      className="relative flex-shrink-0 w-[260px] md:w-[300px] aspect-[9/16] cursor-pointer"
      style={{ perspective: 1200 }}
    >
      <motion.div
        style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
        animate={{ scale: hovered ? 1.025 : 1 }}
        transition={{ type: 'spring', stiffness: 220, damping: 22 }}
        className="relative w-full h-full will-change-transform"
      >
        <div
          className="relative w-full h-full rounded-[26px] overflow-hidden group bg-secondary"
          style={{
            boxShadow: hovered
              ? '0 35px 80px -15px rgba(0,245,255,0.4), 0 25px 60px rgba(157,78,221,0.28)'
              : '0 14px 35px rgba(0,0,0,0.5)',
            transition: 'box-shadow 0.6s cubic-bezier(0.16,1,0.3,1)',
          }}
        >
          {/* Loading shimmer */}
          {!isLoaded && (
            <div
              className="absolute inset-0 animate-pulse"
              style={{
                background:
                  'linear-gradient(135deg, rgba(157,78,221,0.18), rgba(58,134,255,0.12), rgba(0,245,255,0.08))',
              }}
            />
          )}

          {/* Video — properly centered, no crop */}
          {isVisible && (
            <video
              ref={videoRef}
              src={reel.src}
              muted
              loop
              playsInline
              preload="metadata"
              disablePictureInPicture
              controlsList="nodownload noplaybackrate nofullscreen"
              onLoadedData={() => setIsLoaded(true)}
              className="no-controls absolute inset-0 w-full h-full transition-transform duration-[700ms] ease-out group-hover:scale-[1.04] will-change-transform"
              style={{
                objectFit: 'cover',
                objectPosition: 'center center',
                transform: 'translate3d(0,0,0)',
                cursor: 'none',
              }}
            />
          )}

          {/* Bottom-only gradient — no center darkening */}
          <div className="absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-background via-background/40 to-transparent pointer-events-none" />

          {/* Glass reflection sweep */}
          <motion.div
            initial={{ x: '-100%' }}
            animate={hovered ? { x: '120%' } : { x: '-100%' }}
            transition={{ duration: 1.4, ease: 'easeInOut' }}
            className="absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-white/12 to-transparent skew-x-[-20deg] pointer-events-none"
          />

          {/* Top labels */}
          <motion.div
            animate={hovered ? { y: 0, opacity: 1 } : { y: -2, opacity: 0.9 }}
            transition={{ duration: 0.3 }}
            className="absolute top-4 left-4"
          >
            <span
              className="text-[10px] px-2.5 py-1 rounded-full font-medium uppercase tracking-[0.18em]"
              style={{
                background: 'rgba(0,245,255,0.12)',
                color: '#00F5FF',
                border: '1px solid rgba(0,245,255,0.3)',
                backdropFilter: 'blur(10px)',
              }}
            >
              {reel.category}
            </span>
          </motion.div>

          <motion.div
            animate={hovered ? { y: 0, opacity: 1 } : { y: -2, opacity: 0.7 }}
            className="absolute top-4 right-4"
          >
            <span className="text-[10px] px-2 py-1 rounded-md font-mono text-white bg-black/55 backdrop-blur-sm border border-white/10">
              {reel.duration}
            </span>
          </motion.div>

          {/* Title block */}
          <div className="absolute bottom-0 left-0 right-0 p-5">
            <motion.h3
              animate={hovered ? { y: 0, opacity: 1 } : { y: 4, opacity: 0.9 }}
              transition={{ duration: 0.3 }}
              className="text-lg font-display font-bold tracking-tight"
            >
              {reel.title}
            </motion.h3>
            {reel.description && (
              <motion.p
                animate={hovered ? { y: 0, opacity: 0.7 } : { y: 4, opacity: 0 }}
                transition={{ duration: 0.3, delay: 0.05 }}
                className="text-[11px] text-white/60 mt-1"
              >
                {reel.description}
              </motion.p>
            )}
            <motion.div
              initial={{ width: 0 }}
              animate={hovered ? { width: '40px' } : { width: 0 }}
              transition={{ duration: 0.5 }}
              className="h-[2px] bg-gradient-to-r from-accent-purple to-accent-cyan mt-2 rounded-full"
            />
          </div>

          {/* Pulsing neon glow border on hover */}
          <motion.div
            animate={hovered ? { opacity: [0.6, 1, 0.6] } : { opacity: 0 }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute inset-0 rounded-[26px] pointer-events-none"
            style={{
              boxShadow:
                'inset 0 0 0 1.5px rgba(0,245,255,0.5), 0 0 30px rgba(0,245,255,0.18)',
            }}
          />

          <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent pointer-events-none" />
        </div>
      </motion.div>
    </motion.div>
  )
}
