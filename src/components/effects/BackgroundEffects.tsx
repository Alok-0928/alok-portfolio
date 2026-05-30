'use client'

import { useEffect, useMemo } from 'react'
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'

export default function BackgroundEffects() {
  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)
  const springX = useSpring(mouseX, { damping: 50, stiffness: 80, mass: 1 })
  const springY = useSpring(mouseY, { damping: 50, stiffness: 80, mass: 1 })

  // Parallax offsets for orbs
  const orbX1 = useTransform(springX, (v) => v * 0.04)
  const orbY1 = useTransform(springY, (v) => v * 0.04)
  const orbX2 = useTransform(springX, (v) => v * -0.03)
  const orbY2 = useTransform(springY, (v) => v * -0.03)

  useEffect(() => {
    let raf = 0
    let lastX = 0
    let lastY = 0

    const handleMove = (e: MouseEvent) => {
      lastX = e.clientX
      lastY = e.clientY
    }

    const tick = () => {
      mouseX.set(lastX)
      mouseY.set(lastY)
      raf = requestAnimationFrame(tick)
    }

    window.addEventListener('mousemove', handleMove, { passive: true })
    raf = requestAnimationFrame(tick)

    return () => {
      window.removeEventListener('mousemove', handleMove)
      cancelAnimationFrame(raf)
    }
  }, [mouseX, mouseY])

  // Pre-compute particle positions to avoid hydration mismatch and re-renders
  const particles = useMemo(
    () =>
      Array.from({ length: 18 }).map((_, i) => ({
        id: i,
        left: `${(i * 53) % 100}%`,
        top: `${(i * 37) % 100}%`,
        delay: (i * 0.4) % 4,
        duration: 8 + ((i * 1.3) % 6),
      })),
    []
  )

  return (
    <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none">
      {/* Mouse follow spotlight */}
      <motion.div
        className="absolute w-[800px] h-[800px] rounded-full opacity-25 will-change-transform"
        style={{
          background: 'radial-gradient(circle, rgba(157,78,221,0.4) 0%, transparent 60%)',
          x: springX,
          y: springY,
          translateX: '-50%',
          translateY: '-50%',
          filter: 'blur(80px)',
        }}
      />

      {/* Static gradient orbs with parallax */}
      <motion.div
        style={{ x: orbX1, y: orbY1 }}
        className="absolute top-[15%] left-[10%] w-[500px] h-[500px] rounded-full opacity-20 will-change-transform"
      >
        <div className="w-full h-full rounded-full bg-accent-blue blur-[120px] animate-float" />
      </motion.div>

      <motion.div
        style={{ x: orbX2, y: orbY2 }}
        className="absolute bottom-[10%] right-[10%] w-[450px] h-[450px] rounded-full opacity-15 will-change-transform"
      >
        <div className="w-full h-full rounded-full bg-accent-cyan blur-[100px] animate-float-delayed" />
      </motion.div>

      <div className="absolute top-[60%] left-[50%] w-[350px] h-[350px] rounded-full opacity-10 -translate-x-1/2">
        <div className="w-full h-full rounded-full bg-accent-purple blur-[100px] animate-float" />
      </div>

      {/* Grid pattern */}
      <div
        className="absolute inset-0 opacity-[0.025]"
        style={{
          backgroundImage:
            'linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)',
          backgroundSize: '120px 120px',
        }}
      />

      {/* Light, optimized particles */}
      {particles.map((p) => (
        <motion.div
          key={p.id}
          className="absolute w-[3px] h-[3px] rounded-full bg-white/40 will-change-transform"
          style={{ left: p.left, top: p.top }}
          animate={{
            y: [0, -30, 0],
            opacity: [0.2, 0.6, 0.2],
          }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      ))}
    </div>
  )
}
