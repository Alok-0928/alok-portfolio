'use client'

import { useEffect, useRef, useState } from 'react'
import { motion, useScroll, useTransform, useSpring } from 'framer-motion'
import { AnimatedHeading } from '@/components/ui/AnimatedText'
import VideoModal from '@/components/ui/VideoModal'

type Project = {
  title: string
  category: string
  image?: string
  video?: string
  fallbackGradient?: string
  url?: string
  cursor?: string
  featured?: boolean
  icon?: 'play' | 'shop' | 'spark'
  description?: string
  duration?: string
}

const projects: Project[] = [
  {
    title: 'STORZYY',
    category: 'Shopify Stores',
    image: '/assets/images/storzyy.png',
    url: 'https://storzyy.com/',
    cursor: 'VIEW STORE',
    featured: true,
    icon: 'shop',
  },
  {
    title: 'Massage Gun Reel',
    category: 'Performance',
    description: 'Performance Marketing Creative',
    video: '/assets/videos/massager.mp4',
    duration: '0:15',
    cursor: 'WATCH',
    icon: 'play',
  },
  {
    title: 'Performance Campaign',
    category: 'Meta Campaigns',
    image:
      'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1100&h=750&fit=crop',
    cursor: 'VIEW',
  },
  {
    title: 'Product Showcase',
    category: 'UGC Content',
    image:
      'https://images.unsplash.com/photo-1611162616305-c69b3fa7fbe0?w=1100&h=750&fit=crop',
    cursor: 'VIEW',
  },
  {
    title: 'Minimal Beauty',
    category: 'Creative Designs',
    image:
      'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=1100&h=750&fit=crop',
    cursor: 'EXPLORE',
  },
  {
    title: 'Streetwear Drop',
    category: 'Shopify Stores',
    image:
      'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=1100&h=750&fit=crop',
    cursor: 'VIEW',
    icon: 'shop',
  },
  {
    title: 'Cinematic Ad',
    category: 'Video Editing',
    fallbackGradient:
      'linear-gradient(135deg, #050518 0%, #1a0e3a 40%, #3A86FF 75%, #9D4EDD 100%)',
    cursor: 'WATCH',
    icon: 'play',
  },
]

export default function CreativeVault() {
  const containerRef = useRef<HTMLDivElement>(null)
  const [travel, setTravel] = useState('-72%')
  const [activeVideo, setActiveVideo] = useState<Project | null>(null)

  useEffect(() => {
    const onResize = () => {
      const cardW = window.innerWidth >= 768 ? 540 : 440
      const gap = 28
      const padding = window.innerWidth >= 1024 ? 80 : 48
      const totalW = projects.length * cardW + (projects.length - 1) * gap + padding * 2
      const max = totalW - window.innerWidth
      const pct = -((max / totalW) * 100)
      setTravel(`${Math.max(-78, Math.min(-30, pct))}%`)
    }
    onResize()
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  })

  const rawX = useTransform(scrollYProgress, [0, 1], ['0%', travel])
  const x = useSpring(rawX, { damping: 28, stiffness: 90, mass: 0.4 })
  const progressWidth = useTransform(scrollYProgress, [0, 1], ['0%', '100%'])

  return (
    <>
      <section id="work" ref={containerRef} className="relative h-[340vh]">
        <div className="sticky top-0 h-screen flex flex-col justify-center overflow-hidden">
          <div className="max-w-7xl mx-auto px-6 lg:px-10 mb-12 w-full flex items-end justify-between gap-6">
            <div>
              <motion.span
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-xs uppercase tracking-[0.25em] text-accent-purple font-medium"
              >
                Portfolio
              </motion.span>
              <AnimatedHeading
                text="Creative Vault"
                className="text-3xl md:text-4xl lg:text-5xl font-display font-bold mt-4 leading-[1.1] tracking-tight"
              />
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                className="text-white/45 mt-4 max-w-md"
              >
                Stories, visuals and experiences crafted to capture attention.
              </motion.p>
            </div>

            <div className="hidden md:flex flex-col items-end gap-2 pb-2">
              <span className="text-[10px] uppercase tracking-[0.25em] text-white/30">Scroll</span>
              <div className="w-32 h-[2px] bg-white/10 rounded-full overflow-hidden">
                <motion.div
                  style={{ width: progressWidth }}
                  className="h-full bg-gradient-to-r from-accent-purple via-accent-blue to-accent-cyan"
                />
              </div>
            </div>
          </div>

          <motion.div
            style={{ x }}
            className="flex gap-7 pl-6 lg:pl-10 will-change-transform"
          >
            {projects.map((project, i) => (
              <ProjectCard
                key={i}
                project={project}
                index={i}
                onOpenVideo={(p) => setActiveVideo(p)}
              />
            ))}
          </motion.div>
        </div>
      </section>

      <VideoModal
        src={activeVideo?.video || null}
        title={activeVideo?.title}
        category={activeVideo?.category}
        onClose={() => setActiveVideo(null)}
      />
    </>
  )
}

function PlayIcon() {
  return (
    <svg
      width="56"
      height="56"
      viewBox="0 0 24 24"
      fill="white"
      className="opacity-90 drop-shadow-[0_4px_12px_rgba(157,78,221,0.6)]"
    >
      <path d="M8 5v14l11-7z" />
    </svg>
  )
}

function ShopIcon() {
  return (
    <svg
      width="56"
      height="56"
      viewBox="0 0 24 24"
      fill="none"
      stroke="white"
      strokeWidth="1.5"
      className="opacity-90"
    >
      <path d="M3 9l1.5-5h15L21 9M3 9v10a2 2 0 002 2h14a2 2 0 002-2V9M3 9h18M9 13a3 3 0 006 0" />
    </svg>
  )
}

function FallbackThumbnail({ project }: { project: Project }) {
  return (
    <div className="w-full h-full relative" style={{ background: project.fallbackGradient }}>
      <div
        className="absolute inset-0 opacity-30"
        style={{
          backgroundImage:
            'linear-gradient(rgba(255,255,255,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.08) 1px, transparent 1px)',
          backgroundSize: '60px 60px',
        }}
      />
      <motion.div
        animate={{
          background: [
            'radial-gradient(circle at 30% 30%, rgba(255,255,255,0.18), transparent 50%)',
            'radial-gradient(circle at 70% 70%, rgba(255,255,255,0.18), transparent 50%)',
            'radial-gradient(circle at 30% 30%, rgba(255,255,255,0.18), transparent 50%)',
          ],
        }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute inset-0"
      />
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="relative">
          <div className="absolute inset-0 rounded-full bg-white/20 blur-2xl" />
          <div
            className="relative w-20 h-20 rounded-full flex items-center justify-center"
            style={{
              background: 'rgba(255,255,255,0.08)',
              backdropFilter: 'blur(20px)',
              border: '1px solid rgba(255,255,255,0.18)',
            }}
          >
            {project.icon === 'play' ? <PlayIcon /> : <ShopIcon />}
          </div>
        </div>
      </div>
    </div>
  )
}

function ProjectCard({
  project,
  index,
  onOpenVideo,
}: {
  project: Project
  index: number
  onOpenVideo: (p: Project) => void
}) {
  const cardRef = useRef<HTMLDivElement>(null)
  const videoRef = useRef<HTMLVideoElement>(null)
  const [hovered, setHovered] = useState(false)
  const [isVisible, setIsVisible] = useState(false)

  // Lazy mount video only when in viewport
  useEffect(() => {
    if (!project.video || !cardRef.current) return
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
  }, [project.video])

  // Hover preview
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

  const handleClick = () => {
    if (project.video) {
      onOpenVideo(project)
    }
  }

  // Decide wrapper element type
  if (project.url) {
    return (
      <motion.a
        ref={cardRef as any}
        href={project.url}
        target="_blank"
        rel="noopener noreferrer"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: index * 0.05 }}
        whileHover={{ y: -8 }}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        data-cursor={project.cursor || 'VIEW'}
        className="relative flex-shrink-0 w-[440px] md:w-[540px] h-[380px] md:h-[440px] rounded-[28px] overflow-hidden group block will-change-transform"
        style={{ boxShadow: '0 20px 60px rgba(0,0,0,0.45)' }}
      >
        <CardContent project={project} hovered={hovered} videoRef={videoRef} isVisible={isVisible} />
      </motion.a>
    )
  }

  return (
    <motion.div
      ref={cardRef}
      onClick={handleClick}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.05 }}
      whileHover={{ y: -8 }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      data-cursor={project.cursor || 'VIEW'}
      data-cursor-type={project.video ? 'video' : undefined}
      className="relative flex-shrink-0 w-[440px] md:w-[540px] h-[380px] md:h-[440px] rounded-[28px] overflow-hidden group block will-change-transform"
      style={{ boxShadow: '0 20px 60px rgba(0,0,0,0.45)' }}
    >
      <CardContent project={project} hovered={hovered} videoRef={videoRef} isVisible={isVisible} />
    </motion.div>
  )
}

function CardContent({
  project,
  hovered,
  videoRef,
  isVisible,
}: {
  project: Project
  hovered: boolean
  videoRef: React.RefObject<HTMLVideoElement>
  isVisible: boolean
}) {
  return (
    <>
      <div className="absolute inset-0">
        {project.video ? (
          <>
            {isVisible && (
              <video
                ref={videoRef}
                src={project.video}
                muted
                loop
                playsInline
                preload="metadata"
                disablePictureInPicture
                controlsList="nodownload noplaybackrate nofullscreen"
                className="no-controls absolute inset-0 w-full h-full object-cover transition-transform duration-[800ms] ease-out group-hover:scale-110 will-change-transform"
                style={{
                  objectPosition: 'center center',
                  transform: 'translate3d(0,0,0)',
                  cursor: 'none',
                }}
              />
            )}
            {/* Decorative dim layer when not hovered */}
            <div
              className="absolute inset-0 transition-opacity duration-500"
              style={{
                background:
                  'linear-gradient(135deg, rgba(0,0,0,0.35), rgba(0,0,0,0.15))',
                opacity: hovered ? 0 : 0.5,
              }}
            />
          </>
        ) : project.image ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={project.image}
            alt={project.title}
            loading="lazy"
            className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-[800ms] ease-out group-hover:scale-110"
          />
        ) : (
          <div className="w-full h-full transition-transform duration-[800ms] ease-out group-hover:scale-105">
            <FallbackThumbnail project={project} />
          </div>
        )}
      </div>

      {/* Bottom-only gradient */}
      <div className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-background via-background/30 to-transparent opacity-80" />

      {project.featured && (
        <div className="absolute top-5 left-5 z-10">
          <div
            className="px-3 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-[0.2em] text-white border border-white/15 backdrop-blur-md flex items-center gap-1.5"
            style={{
              background:
                'linear-gradient(135deg, rgba(157,78,221,0.55), rgba(58,134,255,0.55))',
            }}
          >
            <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
            Featured
          </div>
        </div>
      )}

      {project.duration && (
        <div className="absolute top-5 right-5 z-10">
          <span className="text-[10px] px-2 py-1 rounded-md font-mono text-white bg-black/55 backdrop-blur-sm border border-white/10">
            {project.duration}
          </span>
        </div>
      )}

      {project.url && (
        <div className="absolute top-5 right-5 w-10 h-10 rounded-full glass-strong border border-white/10 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-500 group-hover:rotate-45">
          <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M7 17L17 7M17 7H8M17 7v9" />
          </svg>
        </div>
      )}

      <div className="absolute bottom-0 left-0 right-0 p-7 md:p-9">
        <span className="block text-xs uppercase tracking-[0.25em] text-accent-purple font-medium translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
          {project.category}
        </span>
        <h3 className="text-2xl md:text-3xl font-display font-bold mt-2 translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500 delay-75">
          {project.title}
        </h3>
        {project.description && (
          <p className="mt-1.5 text-xs text-white/50 translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500 delay-100">
            {project.description}
          </p>
        )}
        <div className="mt-4 h-[2px] w-0 group-hover:w-14 bg-gradient-to-r from-accent-purple to-accent-cyan transition-all duration-500 delay-150" />
        {project.url && (
          <p className="mt-3 text-xs text-white/50 translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500 delay-200">
            {project.url.replace('https://', '').replace(/\/$/, '')} →
          </p>
        )}
      </div>

      <div className="absolute inset-0 rounded-[28px] border border-white/0 group-hover:border-accent-purple/30 transition-colors duration-500 pointer-events-none" />
    </>
  )
}
