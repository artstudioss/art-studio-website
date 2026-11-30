import { useEffect, useRef } from 'react'

// Trail of soft paint dots that fade out. Mouse: follows the cursor. Touch: follows the
// finger while it moves, and a tap gives a small splash. Mounted only when motion is allowed.
const COLORS = ['#A8D5BA', '#2F7D5B', '#CBE2D2', '#E7F1CC']

type Dot = { x: number; y: number; r: number; a: number; c: string; vx: number; vy: number }

export default function PaintCursor() {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const c = ref.current!
    const ctx = c.getContext('2d')!
    let dots: Dot[] = []
    let raf = 0

    const size = () => {
      c.width = innerWidth * devicePixelRatio
      c.height = innerHeight * devicePixelRatio
      ctx.setTransform(devicePixelRatio, 0, 0, devicePixelRatio, 0, 0)
    }
    const color = () => COLORS[(Math.random() * COLORS.length) | 0]
    const add = (x: number, y: number, r: number, vx = 0, vy = 0) => {
      dots.push({ x, y, r, a: 0.55, c: color(), vx, vy })
      if (dots.length > 80) dots.shift()
      if (!raf) raf = requestAnimationFrame(tick) // only animate while there are dots
    }
    const tick = () => {
      ctx.clearRect(0, 0, innerWidth, innerHeight)
      dots = dots.filter((d) => (d.a -= 0.012) > 0)
      for (const d of dots) {
        d.x += d.vx
        d.y += d.vy
        d.vx *= 0.9
        d.vy *= 0.9
        ctx.globalAlpha = d.a
        ctx.fillStyle = d.c
        ctx.beginPath()
        ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2)
        ctx.fill()
      }
      raf = dots.length ? requestAnimationFrame(tick) : 0
    }

    const onMouse = (e: PointerEvent) => e.pointerType === 'mouse' && add(e.clientX, e.clientY, 3 + Math.random() * 5)
    const onTouchMove = (e: TouchEvent) => {
      for (const t of e.touches) add(t.clientX, t.clientY, 4 + Math.random() * 6)
    }
    const onTap = (e: PointerEvent) => {
      if (e.pointerType === 'mouse') return
      for (let i = 0; i < 10; i++) {
        const angle = Math.random() * Math.PI * 2
        const speed = 1.5 + Math.random() * 3
        add(e.clientX, e.clientY, 3 + Math.random() * 6, Math.cos(angle) * speed, Math.sin(angle) * speed)
      }
    }

    size()
    addEventListener('resize', size)
    addEventListener('pointermove', onMouse, { passive: true })
    addEventListener('touchmove', onTouchMove, { passive: true })
    addEventListener('pointerdown', onTap, { passive: true })
    return () => {
      cancelAnimationFrame(raf)
      removeEventListener('resize', size)
      removeEventListener('pointermove', onMouse)
      removeEventListener('touchmove', onTouchMove)
      removeEventListener('pointerdown', onTap)
    }
  }, [])

  return <canvas ref={ref} className="pointer-events-none fixed inset-0 z-50 h-full w-full" aria-hidden />
}
