'use client'

import { useState, useRef, useEffect } from 'react'
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useSpring,
  useTransform,
} from 'framer-motion'
import APIntroOverlay from './APIntroOverlay'

const roles = [
  'Shopify Developer',
  'Video Editor',
  'Meta Ads Expert',
  'UGC Specialist',
]

export default function APLogoCard() {
  const [isHovered, setIsHovered] = useState(false)
  const [isOpen, setIsOpen] = useState(false)
  const [popupPosition, setPopupPosition] = useState<{ left: number; top: number } | null>(null)
  const ref = useRef<HTMLButtonElement>(null)

  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [12, -12]), {
    damping: 20,
    stiffness: 220,
  })
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-14, 14]), {
    damping: 20,
    stiffness: 220,
  })

  // Magnetic pull
  const magX = useSpring(useMotionValue(0), { damping: 18, stiffness: 200, mass: 0.3 })
  const magY = useSpring(useMotionValue(0), { damping: 18, stiffness: 200, mass: 0.3 })

  const updatePosition = () => {
    if (!ref.current) return
    const rect = ref.current.getBoundingClientRect()
    const popupWidth = 320
    const margin = 14
    let left = rect.left
    if (left + popupWidth > window.innerWidth - 16) {
      left = window.innerWidth - popupWidth - 16
    }
    if (left < 16) left = 16
    setPopupPosition({ left, top: rect.bottom + margin })
  }

  useEffect(() => {
    if (!isHovered) return
    updatePosition()
    window.addEventListener('resize', updatePosition)
    window.addEventListener('scroll', updatePosition, true)
    return () => {
      window.removeEventListener('resize', updatePosition)
      window.removeEventListener('scroll', updatePosition, true)
    }
  }, [isHovered])

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return
    const rect = ref.current.getBoundingClientRect()
    const cx = rect.left + rect.width / 2
    const cy = rect.top + rect.height / 2
    x.set((e.clientX - rect.left) / rect.width - 0.5)
    y.set((e.clientY - rect.top) / rect.height - 0.5)
    // magnetic pull (gentle)
    magX.set((e.clientX - cx) * 0.25)
    magY.set((e.clientY - cy) * 0.25)
  }

  const handleLeave = () => {
    x.set(0)
    y.set(0)
    magX.set(0)
    magY.set(0)
    setIsHovered(false)
  }

  return (
    <>
      <div
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={handleLeave}
        onMouseMove={handleMouseMove}
        className="relative"
        style={{ perspective: 800 }}
      >
        <motion.button
          ref={ref}
          onClick={() => setIsOpen(true)}
          style={{
            x: magX,
            y: magY,
            rotateX,
            rotateY,
            transformStyle: 'preserve-3d',
          }}
          className="relative inline-flex items-center justify-center will-change-transform"
          aria-label="Open profile"
        >
          {/* Energy pulse ring (only on hover) */}
          <motion.div
            animate={
              isHovered
                ? { scale: [1, 1.7, 2], opacity: [0.45, 0.18, 0] }
                : { scale: 1, opacity: 0 }
            }
            transition={{ duration: 1.6, repeat: Infinity, ease: 'easeOut' }}
            className="absolute inset-0 rounded-full pointer-events-none"
            style={{
              background:
                'radial-gradient(circle, rgba(157,78,221,0.5) 0%, transparent 70%)',
              filter: 'blur(6px)',
            }}
          />

          {/* Holographic glow */}
          <motion.div
            animate={isHovered ? { opacity: 1, scale: 1.25 } : { opacity: 0, scale: 1 }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
            className="absolute inset-0 rounded-2xl bg-accent-purple/45 blur-xl pointer-events-none"
          />

          <div
            className="relative w-11 h-11 rounded-2xl flex items-center justify-center overflow-hidden"
            style={{
              background:
                'linear-gradient(135deg, rgba(20,20,25,0.85), rgba(12,12,16,0.95))',
              backdropFilter: 'blur(20px)',
              border: '1px solid rgba(255,255,255,0.09)',
              boxShadow:
                '0 8px 24px rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.06)',
            }}
          >
            <motion.div
              animate={
                isHovered
                  ? {
                      background: [
                        'linear-gradient(135deg, rgba(157,78,221,0.3), rgba(58,134,255,0.3))',
                        'linear-gradient(135deg, rgba(58,134,255,0.3), rgba(0,245,255,0.3))',
                        'linear-gradient(135deg, rgba(0,245,255,0.3), rgba(157,78,221,0.3))',
                      ],
                    }
                  : { background: 'transparent' }
              }
              transition={{ duration: 3, repeat: Infinity }}
              className="absolute inset-0"
            />

            <span
              className="relative z-10 text-base font-display font-bold tracking-tight"
              style={{
                background: 'linear-gradient(135deg, #fff 0%, #c0c0c8 100%)',
                WebkitBackgroundClip: 'text',
                backgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}
            >
              AP
            </span>

            <motion.div
              initial={{ x: '-100%' }}
              animate={isHovered ? { x: '120%' } : { x: '-100%' }}
              transition={{ duration: 1, ease: 'easeInOut' }}
              className="absolute inset-y-0 w-1/2 bg-gradient-to-r from-transparent via-white/22 to-transparent skew-x-[-20deg] pointer-events-none"
            />
          </div>
        </motion.button>
      </div>

      {/* Smart-positioned premium popup with profile image */}
      <AnimatePresence>
        {isHovered && !isOpen && popupPosition && (
          <motion.div
            initial={{ opacity: 0, y: -8, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.97 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            style={{
              position: 'fixed',
              left: popupPosition.left,
              top: popupPosition.top,
              width: 320,
            }}
            className="z-[60] pointer-events-none"
          >
            <div className="absolute -inset-4 -z-10 rounded-3xl bg-gradient-to-br from-accent-purple/15 via-transparent to-accent-cyan/15 blur-2xl" />

            <div
              className="relative rounded-2xl overflow-hidden"
              style={{
                background: 'rgba(14,14,16,0.9)',
                backdropFilter: 'blur(30px)',
                border: '1px solid rgba(255,255,255,0.07)',
                boxShadow:
                  '0 25px 60px -15px rgba(157,78,221,0.4), 0 15px 40px rgba(0,0,0,0.55)',
              }}
            >
              <motion.div
                animate={{ backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'] }}
                transition={{ duration: 5, repeat: Infinity, ease: 'linear' }}
                className="h-[2px]"
                style={{
                  background:
                    'linear-gradient(90deg, #9D4EDD, #3A86FF, #00F5FF, #9D4EDD)',
                  backgroundSize: '200% 100%',
                }}
              />

              <div className="p-5">
                {/* Header with profile image + name */}
                <div className="flex items-center gap-3.5">
                  <div className="relative flex-shrink-0">
                    <motion.div
                      animate={{ scale: [1, 1.1, 1], opacity: [0.5, 0.75, 0.5] }}
                      transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
                      className="absolute inset-0 rounded-full bg-gradient-to-br from-accent-purple to-accent-blue blur-md"
                    />
                    <div
                      className="relative w-12 h-12 rounded-full overflow-hidden"
                      style={{
                        border: '1.5px solid rgba(255,255,255,0.12)',
                        boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.18)',
                      }}
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src="/assets/images/hero.png"
                        alt="Alok Panchal"
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <span className="absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full bg-green-400 border-2 border-[#0e0e10]" />
                  </div>

                  <div className="flex-1 min-w-0">
                    <p className="text-[10px] uppercase tracking-[0.2em] text-accent-purple font-medium">
                      Creative Director
                    </p>
                    <h4 className="text-base font-display font-bold mt-0.5 truncate">
                      Alok Panchal
                    </h4>
                  </div>
                </div>

                {/* Roles */}
                <div className="mt-4 grid grid-cols-2 gap-x-3 gap-y-1.5">
                  {roles.map((role, i) => (
                    <motion.div
                      key={role}
                      initial={{ opacity: 0, x: -8 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.12 + i * 0.05 }}
                      className="flex items-center gap-1.5 text-[11px] text-white/65"
                    >
                      <span className="w-1 h-1 rounded-full bg-accent-cyan flex-shrink-0" />
                      <span className="truncate">{role}</span>
                    </motion.div>
                  ))}
                </div>

                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.35 }}
                  className="mt-4 pt-3.5 border-t border-white/[0.06] flex items-center justify-between"
                >
                  <div className="flex items-center gap-1.5">
                    <span className="relative flex w-1.5 h-1.5">
                      <span className="absolute inline-flex w-full h-full rounded-full bg-green-400 opacity-75 animate-ping" />
                      <span className="relative inline-flex w-1.5 h-1.5 rounded-full bg-green-400" />
                    </span>
                    <span className="text-[10px] uppercase tracking-[0.18em] text-white/55">
                      Available
                    </span>
                  </div>
                  <span className="text-[10px] uppercase tracking-[0.18em] text-accent-cyan">
                    Tap to expand →
                  </span>
                </motion.div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <APIntroOverlay isOpen={isOpen} onClose={() => setIsOpen(false)} />
    </>
  )
}
