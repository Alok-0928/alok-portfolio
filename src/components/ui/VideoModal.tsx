'use client'

import { useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

interface VideoModalProps {
  src: string | null
  title?: string
  category?: string
  onClose: () => void
}

export default function VideoModal({ src, title, category, onClose }: VideoModalProps) {
  const videoRef = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    if (!src) return
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', handleKey)
    document.body.style.overflow = 'hidden'

    // Auto-play with sound when modal opens
    const v = videoRef.current
    if (v) {
      v.muted = false
      v.volume = 0.9
      v.currentTime = 0
      v.play().catch(() => {})
    }

    return () => {
      window.removeEventListener('keydown', handleKey)
      document.body.style.overflow = ''
    }
  }, [src, onClose])

  return (
    <AnimatePresence>
      {src && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35 }}
          className="fixed inset-0 z-[300] flex items-center justify-center p-4"
          style={{ background: 'rgba(5,5,5,0.92)', backdropFilter: 'blur(24px)' }}
          onClick={onClose}
        >
          {/* Decorative neon rings */}
          {[0, 1].map((i) => (
            <motion.div
              key={i}
              initial={{ scale: 0, opacity: 0.5 }}
              animate={{ scale: 5, opacity: 0 }}
              transition={{ duration: 2.5, delay: i * 0.5, repeat: Infinity, ease: 'easeOut' }}
              className="absolute w-40 h-40 rounded-full border pointer-events-none"
              style={{
                borderColor: i === 0 ? '#9D4EDD' : '#00F5FF',
              }}
            />
          ))}

          <motion.div
            initial={{ scale: 0.85, y: 30, opacity: 0 }}
            animate={{ scale: 1, y: 0, opacity: 1 }}
            exit={{ scale: 0.92, y: 20, opacity: 0 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-md"
          >
            {/* Close button */}
            <button
              onClick={onClose}
              className="absolute -top-12 right-0 w-10 h-10 rounded-full glass border border-white/10 flex items-center justify-center hover:bg-white/[0.08] transition-colors group z-10"
              aria-label="Close"
            >
              <svg className="w-4 h-4 transition-transform group-hover:rotate-90" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M18 6L6 18M6 6l12 12" />
              </svg>
            </button>

            {/* Title pill */}
            {(title || category) && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="absolute -top-12 left-0 flex items-center gap-2"
              >
                {category && (
                  <span
                    className="text-[10px] px-2.5 py-1 rounded-full font-medium uppercase tracking-[0.18em]"
                    style={{
                      background: 'rgba(0,245,255,0.15)',
                      color: '#00F5FF',
                      border: '1px solid rgba(0,245,255,0.3)',
                    }}
                  >
                    {category}
                  </span>
                )}
                {title && <span className="text-sm text-white/80 font-medium">{title}</span>}
              </motion.div>
            )}

            <div
              className="relative aspect-[9/16] rounded-[24px] overflow-hidden"
              style={{
                boxShadow: '0 40px 100px -20px rgba(157,78,221,0.6), 0 25px 70px rgba(0,245,255,0.3)',
                border: '1px solid rgba(255,255,255,0.08)',
              }}
            >
              <video
                ref={videoRef}
                src={src}
                controls
                playsInline
                autoPlay
                className="absolute inset-0 w-full h-full object-cover"
                style={{ cursor: 'auto' }}
              />
            </div>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="text-center mt-4 text-[10px] text-white/35 uppercase tracking-[0.25em]"
            >
              Press ESC or click outside to close
            </motion.p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
