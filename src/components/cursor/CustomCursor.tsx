'use client'

import { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

type CursorVariant = 'default' | 'link' | 'text' | 'video'

export default function CustomCursor() {
  const [variant, setVariant] = useState<CursorVariant>('default')
  const [cursorText, setCursorText] = useState('')
  const [isHidden, setIsHidden] = useState(true)
  const [isMounted, setIsMounted] = useState(false)

  // Refs for direct DOM manipulation (faster than React state)
  const dotRef = useRef<HTMLDivElement>(null)
  const ringRef = useRef<HTMLDivElement>(null)
  const glowRef = useRef<HTMLDivElement>(null)

  // Mouse target position
  const mouseRef = useRef({ x: -100, y: -100 })

  // Animated positions (lerped towards mouse)
  const dotPos = useRef({ x: -100, y: -100 })
  const ringPos = useRef({ x: -100, y: -100 })
  const glowPos = useRef({ x: -100, y: -100 })

  useEffect(() => {
    setIsMounted(true)

    let raf = 0
    const move = (e: MouseEvent) => {
      mouseRef.current.x = e.clientX
      mouseRef.current.y = e.clientY
      if (isHidden) setIsHidden(false)
    }

    const tick = () => {
      // Lerp towards target — different speeds per layer
      const m = mouseRef.current
      // Dot: very fast (0.5)
      dotPos.current.x += (m.x - dotPos.current.x) * 0.5
      dotPos.current.y += (m.y - dotPos.current.y) * 0.5
      // Ring: medium (0.22)
      ringPos.current.x += (m.x - ringPos.current.x) * 0.22
      ringPos.current.y += (m.y - ringPos.current.y) * 0.22
      // Glow: slow (0.12)
      glowPos.current.x += (m.x - glowPos.current.x) * 0.12
      glowPos.current.y += (m.y - glowPos.current.y) * 0.12

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${dotPos.current.x}px, ${dotPos.current.y}px, 0) translate(-50%, -50%)`
      }
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringPos.current.x}px, ${ringPos.current.y}px, 0) translate(-50%, -50%)`
      }
      if (glowRef.current) {
        glowRef.current.style.transform = `translate3d(${glowPos.current.x}px, ${glowPos.current.y}px, 0) translate(-50%, -50%)`
      }

      raf = requestAnimationFrame(tick)
    }

    const over = (e: MouseEvent) => {
      const target = e.target as HTMLElement
      const trigger = target.closest('[data-cursor]') as HTMLElement | null

      if (trigger) {
        const text = trigger.getAttribute('data-cursor') || ''
        const type = trigger.getAttribute('data-cursor-type') || ''
        if (type === 'video' || text === 'PLAY' || text === 'WATCH') {
          setVariant('video')
        } else {
          setVariant('text')
        }
        setCursorText(text)
        return
      }

      if (target.closest('a, button, [role="button"], input, textarea, select, label')) {
        setVariant('link')
        setCursorText('')
        return
      }

      setVariant('default')
      setCursorText('')
    }

    const leave = () => setIsHidden(true)
    const enter = () => setIsHidden(false)

    window.addEventListener('mousemove', move, { passive: true })
    document.addEventListener('mouseover', over)
    document.documentElement.addEventListener('mouseleave', leave)
    document.documentElement.addEventListener('mouseenter', enter)
    raf = requestAnimationFrame(tick)

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('mousemove', move)
      document.removeEventListener('mouseover', over)
      document.documentElement.removeEventListener('mouseleave', leave)
      document.documentElement.removeEventListener('mouseenter', enter)
    }
  }, [isHidden])

  if (!isMounted) return null
  if (typeof window !== 'undefined' && window.matchMedia('(pointer: coarse)').matches) return null

  const ringSize =
    variant === 'text' ? 84 : variant === 'video' ? 76 : variant === 'link' ? 40 : 28
  const dotSize = variant === 'default' ? 4 : variant === 'link' ? 2 : 0
  const ringBorder =
    variant === 'default'
      ? 'rgba(255,255,255,0.55)'
      : variant === 'link'
        ? 'rgba(255,255,255,0.7)'
        : variant === 'text'
          ? 'rgba(157,78,221,0.7)'
          : 'rgba(0,245,255,0.85)'

  return (
    <>
      {/* Soft glow trail */}
      <div
        ref={glowRef}
        aria-hidden
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: 80,
          height: 80,
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(157,78,221,0.4), transparent 70%)',
          pointerEvents: 'none',
          zIndex: 9997,
          opacity: isHidden ? 0 : variant === 'default' ? 0.45 : 0.65,
          transition: 'opacity 0.25s ease',
          willChange: 'transform',
        }}
      />

      {/* Outer ring — transparent, border only */}
      <div
        ref={ringRef}
        aria-hidden
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          pointerEvents: 'none',
          zIndex: 9998,
          opacity: isHidden ? 0 : 1,
          transition: 'opacity 0.25s ease',
          willChange: 'transform',
        }}
      >
        <div
          style={{
            width: ringSize,
            height: ringSize,
            borderRadius: '50%',
            border: `1.4px solid ${ringBorder}`,
            background: 'transparent',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            transition:
              'width 0.35s cubic-bezier(0.16,1,0.3,1), height 0.35s cubic-bezier(0.16,1,0.3,1)',
          }}
        >
          <AnimatePresence mode="wait">
            {variant === 'text' && cursorText && (
              <motion.span
                key={cursorText}
                initial={{ opacity: 0, scale: 0.7 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.7 }}
                transition={{ duration: 0.18 }}
                style={{
                  fontSize: 10,
                  fontWeight: 700,
                  letterSpacing: '0.18em',
                  textTransform: 'uppercase',
                  color: 'white',
                }}
              >
                {cursorText}
              </motion.span>
            )}
            {variant === 'video' && (
              <motion.svg
                key="play"
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.5 }}
                transition={{ duration: 0.2 }}
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="#00F5FF"
                style={{ marginLeft: 2 }}
              >
                <path d="M8 5v14l11-7z" />
              </motion.svg>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Inner dot */}
      <div
        ref={dotRef}
        aria-hidden
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          pointerEvents: 'none',
          zIndex: 9999,
          opacity: isHidden ? 0 : variant === 'text' || variant === 'video' ? 0 : 0.85,
          transition: 'opacity 0.2s ease',
          willChange: 'transform',
          mixBlendMode: 'difference',
        }}
      >
        <div
          style={{
            width: dotSize,
            height: dotSize,
            borderRadius: '50%',
            background: 'white',
            transition:
              'width 0.3s cubic-bezier(0.16,1,0.3,1), height 0.3s cubic-bezier(0.16,1,0.3,1)',
          }}
        />
      </div>
    </>
  )
}
