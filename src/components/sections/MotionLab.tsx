'use client'

import { useEffect, useRef, useState } from 'react'
import { motion, useScroll, useTransform, useSpring } from 'framer-motion'
import { AnimatedHeading } from '@/components/ui/AnimatedText'
import ReelCard, { type Reel } from '@/components/ui/ReelCard'
import VideoModal from '@/components/ui/VideoModal'

const reels: Reel[] = [
  { src: '/assets/videos/1.mp4', title: 'Brand Story', duration: '0:30', category: 'Reel' },
  { src: '/assets/videos/2.mp4', title: 'Product Hook', duration: '0:15', category: 'Short' },
  { src: '/assets/videos/3.mp4', title: 'Lifestyle Edit', duration: '0:45', category: 'Reel' },
  { src: '/assets/videos/4.mp4', title: 'Cinematic Cut', duration: '0:60', category: 'Showreel' },
  { src: '/assets/videos/5.mp4', title: 'Fashion Motion', duration: '0:25', category: 'Reel' },
  { src: '/assets/videos/6.mp4', title: 'UGC Story', duration: '0:30', category: 'UGC' },
]

export default function MotionLab() {
  const containerRef = useRef<HTMLDivElement>(null)
  const [activeReel, setActiveReel] = useState<Reel | null>(null)
  const [travelPx, setTravelPx] = useState(0)

  // Compute how far the track needs to translate
  useEffect(() => {
    const calc = () => {
      // total visible card row width minus viewport width
      const cardWidth = window.innerWidth >= 768 ? 300 : 260
      const gap = 24
      const padding = window.innerWidth >= 1024 ? 80 : 48
      const total = reels.length * cardWidth + (reels.length - 1) * gap + padding * 2
      const viewport = window.innerWidth
      setTravelPx(Math.max(0, total - viewport + 40))
    }
    calc()
    window.addEventListener('resize', calc)
    return () => window.removeEventListener('resize', calc)
  }, [])

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  })

  const rawX = useTransform(scrollYProgress, [0, 1], [0, -travelPx])
  const x = useSpring(rawX, { damping: 30, stiffness: 100, mass: 0.4 })

  // Section travels for ~ 1.4x viewport per card → smooth pace
  const [vw, setVw] = useState(1200)
  useEffect(() => {
    const onResize = () => setVw(window.innerWidth)
    onResize()
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])
  const sectionHeight = `${100 + (travelPx / Math.max(1, vw)) * 90}vh`

  return (
    <>
      <section
        id="motion"
        ref={containerRef}
        className="relative"
        style={{ height: sectionHeight }}
      >
        <div className="sticky top-0 h-screen flex flex-col justify-center overflow-hidden">
          <div className="max-w-7xl mx-auto px-6 lg:px-10 mb-12 w-full flex flex-col md:flex-row md:items-end md:justify-between gap-6">
            <div>
              <motion.span
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-xs uppercase tracking-[0.25em] text-accent-cyan font-medium"
              >
                Motion Lab
              </motion.span>
              <AnimatedHeading
                text="Where Visuals Stop Scrolling"
                className="text-3xl md:text-4xl lg:text-5xl font-display font-bold mt-4 leading-[1.1] tracking-tight"
              />
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                className="text-white/45 mt-4 max-w-md"
              >
                Hover for a silent preview. Click any reel to open with sound.
              </motion.p>
            </div>

            <ScrollProgress progress={scrollYProgress} />
          </div>

          <motion.div
            style={{ x }}
            className="flex gap-6 px-6 lg:px-10 will-change-transform"
          >
            {reels.map((reel, i) => (
              <ReelCard key={i} reel={reel} index={i} onOpen={setActiveReel} />
            ))}
          </motion.div>

          {/* Edge gradients */}
          <div className="absolute left-0 top-0 bottom-0 w-20 bg-gradient-to-r from-background to-transparent z-10 pointer-events-none" />
          <div className="absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-l from-background to-transparent z-10 pointer-events-none" />
        </div>
      </section>

      <VideoModal
        src={activeReel?.src || null}
        title={activeReel?.title}
        category={activeReel?.category}
        onClose={() => setActiveReel(null)}
      />
    </>
  )
}

function ScrollProgress({ progress }: { progress: any }) {
  const width = useTransform(progress, [0, 1], ['0%', '100%'])
  return (
    <div className="hidden md:flex flex-col items-end gap-2 pb-2">
      <span className="text-[10px] uppercase tracking-[0.25em] text-white/30">Scroll</span>
      <div className="w-32 h-[2px] bg-white/10 rounded-full overflow-hidden">
        <motion.div
          style={{ width }}
          className="h-full bg-gradient-to-r from-accent-purple via-accent-blue to-accent-cyan"
        />
      </div>
    </div>
  )
}
