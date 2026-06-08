'use client'

import { useEffect, useRef } from 'react'

const interactiveSelector = 'a, button, input, textarea, select, [role="button"], [data-cursor="interactive"]'

export function MouseFollower() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const current = useRef({ x: 0, y: 0 })
  const target = useRef({ x: 0, y: 0 })
  const active = useRef(false)
  const interactive = useRef(false)

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas?.getContext('2d')
    if (!canvas || !ctx) return

    const media = window.matchMedia('(prefers-reduced-motion: reduce), (pointer: coarse)')
    if (media.matches) return

    let raf = 0
    let width = 0
    let height = 0
    let dpr = 1

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      width = window.innerWidth
      height = window.innerHeight
      canvas.width = Math.floor(width * dpr)
      canvas.height = Math.floor(height * dpr)
      canvas.style.width = `${width}px`
      canvas.style.height = `${height}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      ctx.clearRect(0, 0, width, height)
    }

    const updateInteractiveState = (event: PointerEvent) => {
      const element = event.target
      interactive.current = element instanceof Element && Boolean(element.closest(interactiveSelector))
    }

    const updatePointer = (event: PointerEvent) => {
      target.current.x = event.clientX
      target.current.y = event.clientY
      if (!active.current) {
        current.current.x = event.clientX
        current.current.y = event.clientY
      }
      active.current = true
      canvas.dataset.active = 'true'
      updateInteractiveState(event)
    }

    const hidePointer = () => {
      active.current = false
      interactive.current = false
      canvas.dataset.active = 'false'
    }

    const drawGlow = (x: number, y: number) => {
      const isInteractive = interactive.current
      const radius = isInteractive ? 92 : 68
      const coreRadius = isInteractive ? 7 : 5
      const gradient = ctx.createRadialGradient(x, y, 0, x, y, radius)

      gradient.addColorStop(0, isInteractive ? 'rgba(244, 201, 255, 0.95)' : 'rgba(219, 126, 255, 0.92)')
      gradient.addColorStop(0.14, 'rgba(191, 76, 255, 0.52)')
      gradient.addColorStop(0.42, 'rgba(145, 47, 224, 0.18)')
      gradient.addColorStop(1, 'rgba(145, 47, 224, 0)')

      ctx.globalCompositeOperation = 'lighter'
      ctx.fillStyle = gradient
      ctx.beginPath()
      ctx.arc(x, y, radius, 0, Math.PI * 2)
      ctx.fill()

      ctx.fillStyle = isInteractive ? 'rgba(255, 228, 255, 0.98)' : 'rgba(234, 171, 255, 0.96)'
      ctx.beginPath()
      ctx.arc(x, y, coreRadius, 0, Math.PI * 2)
      ctx.fill()
    }

    const tick = () => {
      ctx.globalCompositeOperation = 'destination-out'
      ctx.fillStyle = 'rgba(0, 0, 0, 0.12)'
      ctx.fillRect(0, 0, width, height)

      if (active.current) {
        const dx = target.current.x - current.current.x
        const dy = target.current.y - current.current.y
        current.current.x += dx * 0.16
        current.current.y += dy * 0.16

        const speed = Math.min(Math.hypot(dx, dy), 120)
        const echoes = speed > 16 ? 2 : 1

        for (let i = echoes; i >= 0; i -= 1) {
          const offset = i * 0.1
          drawGlow(current.current.x - dx * offset, current.current.y - dy * offset)
        }
      }

      raf = window.requestAnimationFrame(tick)
    }

    resize()
    window.addEventListener('resize', resize)
    window.addEventListener('pointermove', updatePointer, { passive: true })
    window.addEventListener('pointerleave', hidePointer)
    window.addEventListener('blur', hidePointer)
    raf = window.requestAnimationFrame(tick)

    return () => {
      window.cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
      window.removeEventListener('pointermove', updatePointer)
      window.removeEventListener('pointerleave', hidePointer)
      window.removeEventListener('blur', hidePointer)
    }
  }, [])

  return (
    <>
      <canvas ref={canvasRef} className="mouse-follower" aria-hidden="true" data-active="false" />
      <style>{`
        .mouse-follower {
          position: fixed;
          inset: 0;
          z-index: 70;
          pointer-events: none;
          mix-blend-mode: screen;
        }

        @media (prefers-reduced-motion: reduce), (pointer: coarse) {
          .mouse-follower {
            display: none;
          }
        }
      `}</style>
    </>
  )
}
