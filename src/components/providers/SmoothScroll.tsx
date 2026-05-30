'use client'

import { useEffect, useRef } from 'react'

export default function SmoothScroll({ children }: { children: React.ReactNode }) {
  const lenisRef = useRef<any>(null)

  useEffect(() => {
    let rafId: number
    let lenisInstance: any

    const init = async () => {
      const Lenis = (await import('@studio-freight/lenis')).default

      lenisInstance = new Lenis({
        duration: 1.4,
        easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        orientation: 'vertical',
        gestureOrientation: 'vertical',
        smoothWheel: true,
        wheelMultiplier: 1,
        touchMultiplier: 2,
        infinite: false,
      })

      lenisRef.current = lenisInstance

      const raf = (time: number) => {
        lenisInstance.raf(time)
        rafId = requestAnimationFrame(raf)
      }

      rafId = requestAnimationFrame(raf)

      // Anchor links
      document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
        anchor.addEventListener('click', (e) => {
          e.preventDefault()
          const targetId = (anchor as HTMLAnchorElement).getAttribute('href')
          if (targetId && targetId !== '#') {
            const target = document.querySelector(targetId)
            if (target) {
              lenisInstance.scrollTo(target as HTMLElement, { offset: 0, duration: 1.6 })
            }
          }
        })
      })
    }

    init()

    return () => {
      if (rafId) cancelAnimationFrame(rafId)
      lenisInstance?.destroy()
    }
  }, [])

  return <>{children}</>
}
