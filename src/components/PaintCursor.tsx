import { useEffect, useRef } from 'react'

// Desktop-only trail of soft paint dots that fade out. Mounted only when motion is allowed.
const COLORS = ['#A8D5BA', '#2F7D5B', '#CBE2D2', '#E7F1CC']

export default function PaintCursor() {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    if (!matchMedia('(pointer: fine)').matches) return
    const c = ref.current!
    const ctx = c.getContext('2d')!
    let dots: { x: number; y: number; r: number; a: number; c: string }[] = []
    let raf = 0
    const size = () => {
      c.width = innerWidth * devicePixelRatio
      c.height = innerHeight * devicePixelRatio
      ctx.setTransform(devicePixelRatio, 0, 0, devicePixelRatio, 0, 0)
    }
    const move = (e: PointerEvent) => {
      dots.push({ x: e.clientX, y: e.clientY, r: 3 + Math.random() * 5, a: 0.5, c: COLORS[(Math.random() * COLORS.length) | 0] })
      if (dots.length > 60) dots.shift()
    }
    const tick = () => {
      ctx.clearRect(0, 0, innerWidth, innerHeight)
      dots = dots.filter((d) => (d.a -= 0.012) > 0)
      for (const d of dots) {
        ctx.globalAlpha = d.a
        ctx.fillStyle = d.c
        ctx.beginPath()
        ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2)
        ctx.fill()
      }
      raf = requestAnimationFrame(tick)
    }
    size()
    addEventListener('resize', size)
    addEventListener('pointermove', move)
    raf = requestAnimationFrame(tick)
    return () => {
      cancelAnimationFrame(raf)
      removeEventListener('resize', size)
      removeEventListener('pointermove', move)
    }
  }, [])

  return <canvas ref={ref} className="pointer-events-none fixed inset-0 z-50 h-full w-full" aria-hidden />
}
