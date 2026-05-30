'use client'

import { useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const roles = [
  'Shopify Developer',
  'Video Editor',
  'Meta Ads Expert',
  'UGC Specialist',
]

export default function APIntroOverlay({
  isOpen,
  onClose,
}: {
  isOpen: boolean
  onClose: () => void
}) {
  useEffect(() => {
    if (!isOpen) return
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', handleKey)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', handleKey)
      document.body.style.overflow = ''
    }
  }, [isOpen, onClose])

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4 }}
          className="fixed inset-0 z-[300] flex items-center justify-center p-6"
          style={{ background: 'rgba(5,5,8,0.9)', backdropFilter: 'blur(28px)' }}
          onClick={onClose}
        >
          {/* Spotlight */}
          <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 0.6, scale: 1 }}
            transition={{ duration: 1, ease: 'easeOut' }}
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                'radial-gradient(circle at 50% 50%, rgba(157,78,221,0.18), transparent 50%)',
            }}
          />

          {/* Floating accent orbs */}
          <motion.div
            animate={{ x: [0, 30, 0], y: [0, -20, 0] }}
            transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute top-1/4 left-1/4 w-72 h-72 rounded-full bg-accent-purple/15 blur-[100px] pointer-events-none"
          />
          <motion.div
            animate={{ x: [0, -30, 0], y: [0, 20, 0] }}
            transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute bottom-1/4 right-1/4 w-72 h-72 rounded-full bg-accent-cyan/12 blur-[100px] pointer-events-none"
          />

          <motion.div
            initial={{ scale: 0.85, y: 30, opacity: 0, rotateX: -10 }}
            animate={{ scale: 1, y: 0, opacity: 1, rotateX: 0 }}
            exit={{ scale: 0.92, y: 20, opacity: 0 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: 0.05 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-xl"
            style={{ perspective: 1500, transformStyle: 'preserve-3d' }}
          >
            <button
              onClick={onClose}
              className="absolute -top-12 right-0 w-10 h-10 rounded-full glass border border-white/10 flex items-center justify-center hover:bg-white/[0.08] transition-colors group"
              aria-label="Close"
            >
              <svg
                className="w-4 h-4 transition-transform group-hover:rotate-90"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="M18 6L6 18M6 6l12 12" />
              </svg>
            </button>

            <div className="relative">
              {/* Rotating gradient border */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
                className="absolute -inset-[1px] rounded-[28px] pointer-events-none"
                style={{
                  background:
                    'conic-gradient(from 0deg, transparent 0%, rgba(157,78,221,0.6) 25%, transparent 50%, rgba(0,245,255,0.6) 75%, transparent 100%)',
                  WebkitMask:
                    'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
                  WebkitMaskComposite: 'xor',
                  maskComposite: 'exclude',
                  padding: 1,
                }}
              />

              <div
                className="relative rounded-[28px] overflow-hidden"
                style={{
                  background: 'rgba(12,12,14,0.92)',
                  backdropFilter: 'blur(40px)',
                  border: '1px solid rgba(255,255,255,0.06)',
                  boxShadow:
                    '0 40px 100px -20px rgba(157,78,221,0.45), 0 25px 70px rgba(0,245,255,0.18), inset 0 1px 0 rgba(255,255,255,0.06)',
                }}
              >
                <div
                  className="absolute top-0 left-1/2 -translate-x-1/2 w-2/3 h-32 pointer-events-none opacity-40"
                  style={{
                    background:
                      'radial-gradient(ellipse at 50% 0%, rgba(157,78,221,0.4) 0%, transparent 70%)',
                  }}
                />

                <div className="relative p-8 md:p-10 flex flex-col items-center text-center">
                  {/* Profile image with rotating ring */}
                  <motion.div
                    initial={{ opacity: 0, scale: 0.4 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.3, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                    className="relative w-28 h-28 md:w-32 md:h-32 mb-6"
                  >
                    {/* Rotating conic ring */}
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 6, repeat: Infinity, ease: 'linear' }}
                      className="absolute -inset-1.5 rounded-full pointer-events-none"
                      style={{
                        background:
                          'conic-gradient(from 0deg, #9D4EDD, #3A86FF, #00F5FF, #9D4EDD)',
                        padding: 2,
                        WebkitMask:
                          'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
                        WebkitMaskComposite: 'xor',
                        maskComposite: 'exclude',
                      }}
                    />

                    {/* Pulsing glow */}
                    <motion.div
                      animate={{ scale: [1, 1.12, 1], opacity: [0.4, 0.7, 0.4] }}
                      transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
                      className="absolute inset-0 rounded-full bg-gradient-to-br from-accent-purple to-accent-blue blur-xl"
                    />

                    <div
                      className="relative w-full h-full rounded-full overflow-hidden"
                      style={{
                        border: '2px solid rgba(255,255,255,0.12)',
                        boxShadow: 'inset 0 2px 6px rgba(255,255,255,0.18)',
                      }}
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src="/assets/images/hero.png"
                        alt="Alok Panchal"
                        className="w-full h-full object-cover"
                      />
                    </div>

                    <span className="absolute bottom-1.5 right-1.5 w-3.5 h-3.5 rounded-full bg-green-400 border-2 border-[#0c0c0e]" />
                  </motion.div>

                  {/* Available pill */}
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 }}
                    className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass border border-white/[0.08]"
                  >
                    <span className="relative flex w-1.5 h-1.5">
                      <span className="absolute inline-flex w-full h-full rounded-full bg-green-400 opacity-75 animate-ping" />
                      <span className="relative inline-flex w-1.5 h-1.5 rounded-full bg-green-400" />
                    </span>
                    <span className="text-[10px] uppercase tracking-[0.22em] text-white/65">
                      Available For Projects
                    </span>
                  </motion.div>

                  <motion.p
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.6 }}
                    className="mt-6 text-[11px] uppercase tracking-[0.32em] text-accent-purple font-medium"
                  >
                    Creative Director
                  </motion.p>

                  <motion.h2
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.7, duration: 0.7 }}
                    className="mt-2 text-3xl md:text-4xl font-display font-bold tracking-[-0.02em] leading-[1.05]"
                  >
                    <span className="gradient-text">Alok Panchal</span>
                  </motion.h2>

                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: 56 }}
                    transition={{ delay: 0.95, duration: 0.6 }}
                    className="mt-4 h-[2px] bg-gradient-to-r from-accent-purple to-accent-cyan rounded-full"
                  />

                  <div className="mt-7 flex flex-wrap gap-2 justify-center">
                    {roles.map((role, i) => (
                      <motion.span
                        key={role}
                        initial={{ opacity: 0, y: 10, scale: 0.92 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        transition={{ delay: 1.05 + i * 0.07 }}
                        className="px-3.5 py-1.5 text-[11px] glass rounded-full text-white/75 border border-white/[0.08]"
                      >
                        {role}
                      </motion.span>
                    ))}
                  </div>

                  <motion.div
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 1.4 }}
                    className="mt-8 flex flex-wrap gap-3 justify-center"
                  >
                    <a
                      href="#contact"
                      onClick={onClose}
                      className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-white text-sm font-medium"
                      style={{
                        background:
                          'linear-gradient(135deg, #9D4EDD, #3A86FF)',
                        boxShadow: '0 12px 35px rgba(157,78,221,0.4)',
                      }}
                    >
                      Hire Me
                      <svg
                        className="w-3.5 h-3.5"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                      >
                        <path d="M5 12h14M12 5l7 7-7 7" />
                      </svg>
                    </a>
                    <a
                      href="https://wa.me/918269343300"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-6 py-3 rounded-full glass text-white text-sm font-medium border border-white/10 hover:bg-white/[0.06] transition-colors"
                    >
                      WhatsApp
                    </a>
                  </motion.div>
                </div>

                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 1.6 }}
                  className="px-8 md:px-10 py-4 border-t border-white/[0.05] flex flex-col sm:flex-row items-center justify-between gap-3 text-xs"
                >
                  <div className="flex items-center gap-5 text-white/40">
                    <a
                      href="https://www.linkedin.com/in/alok-bbab30400/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-white transition-colors"
                    >
                      LinkedIn
                    </a>
                    <a
                      href="mailto:alokpanchal9696@gmail.com"
                      className="hover:text-white transition-colors"
                    >
                      Email
                    </a>
                  </div>
                  <p className="text-white/30 text-[10px] uppercase tracking-[0.2em]">
                    Press ESC to close
                  </p>
                </motion.div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
