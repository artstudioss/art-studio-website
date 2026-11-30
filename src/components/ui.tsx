import { useRef, type ReactNode } from 'react'
import { Link } from 'react-router'
import { motion, useMotionValue, useSpring } from 'motion/react'
import { art, join } from '../content'

/** Primary pill button. Magnetic on desktop: it leans toward the cursor. */
export function Button({
  to,
  href,
  children,
  variant = 'primary',
}: {
  to?: string
  href?: string
  children: ReactNode
  variant?: 'primary' | 'ghost'
}) {
  const ref = useRef<HTMLSpanElement>(null)
  const x = useSpring(useMotionValue(0), { stiffness: 250, damping: 15 })
  const y = useSpring(useMotionValue(0), { stiffness: 250, damping: 15 })
  const move = (e: React.PointerEvent) => {
    if (e.pointerType !== 'mouse' || !ref.current) return
    const r = ref.current.getBoundingClientRect()
    x.set((e.clientX - r.left - r.width / 2) * 0.3)
    y.set((e.clientY - r.top - r.height / 2) * 0.4)
  }
  const reset = () => (x.set(0), y.set(0))
  const cls =
    variant === 'primary'
      ? 'bg-primary text-white hover:bg-primary-dark shadow-lg shadow-primary/25'
      : 'bg-paper/70 text-forest ring-2 ring-forest/15 hover:ring-primary'
  const inner = (
    <motion.span
      ref={ref}
      style={{ x, y }}
      onPointerMove={move}
      onPointerLeave={reset}
      className={`inline-flex items-center gap-2 rounded-full px-6 py-3 font-bold transition-colors ${cls}`}
    >
      {children}
    </motion.span>
  )
  return href ? (
    <a href={href} target="_blank" rel="noreferrer">
      {inner}
    </a>
  ) : (
    <Link to={to!} viewTransition>
      {inner}
    </Link>
  )
}

/** Fade + lift in when scrolled into view (once). */
export function Reveal({ children, delay = 0, className }: { children: ReactNode; delay?: number; className?: string }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.6, delay, ease: [0.2, 0.8, 0.2, 1] }}
    >
      {children}
    </motion.div>
  )
}

/**
 * Animated title: letters rise out of a mask one by one, then the words in `paint`
 * (outlined) get filled green letter by letter like a brush pass. Letters bounce on hover.
 */
export function SplitTitle({ text, paint = [], className = '' }: { text: string; paint?: string[]; className?: string }) {
  const words = text.split(' ')
  const total = text.replace(/ /g, '').length
  const paintStart = 0.45 + total * 0.035
  let n = 0 // running letter index
  let p = 0 // running painted-letter index
  return (
    <h1 aria-label={text} className={className}>
      {words.map((word, wi) => {
        const painted = paint.includes(word)
        return (
          <span key={wi} aria-hidden className="-my-[0.14em] mr-[0.22em] inline-block overflow-hidden py-[0.14em] whitespace-nowrap last:mr-0">
            {[...word].map((ch) => {
              const i = n++
              const k = painted ? p++ : 0
              return (
                <motion.span
                  key={i}
                  className="inline-block"
                  initial={{ y: '115%', rotate: 12 }}
                  animate={{ y: 0, rotate: 0 }}
                  whileHover={{ y: '-0.1em', rotate: -6, transition: { type: 'spring', stiffness: 500, damping: 12 } }}
                  transition={{ delay: 0.15 + i * 0.035, duration: 0.7, ease: [0.2, 0.8, 0.2, 1] }}
                >
                  {painted ? (
                    // outline letter + a filled copy wiped in left-to-right
                    <span className="relative inline-block [-webkit-text-stroke:2px_var(--color-forest)]">
                      <span className="text-transparent">{ch}</span>
                      <motion.span
                        className="absolute inset-0 text-primary"
                        initial={{ clipPath: 'inset(0% 100% 0% 0%)' }}
                        animate={{ clipPath: 'inset(0% 0% 0% 0%)' }}
                        transition={{ delay: paintStart + k * 0.07, duration: 0.45, ease: 'easeOut' }}
                      >
                        {ch}
                      </motion.span>
                    </span>
                  ) : (
                    ch
                  )}
                </motion.span>
              )
            })}
          </span>
        )
      })}
    </h1>
  )
}

/** Responsive artwork image. */
export function Art({ slug, alt, w, h, className = '', eager }: { slug: string; alt: string; w: number; h: number; className?: string; eager?: boolean }) {
  return (
    <img
      src={art(slug)}
      srcSet={`${art(slug)} 800w, ${art(slug, 1600)} 1600w`}
      sizes="(min-width: 768px) 50vw, 100vw"
      width={w}
      height={h}
      alt={alt}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      className={className}
    />
  )
}

/** Title block for inner pages. */
export function PageHero({ eyebrow, title, paint, children }: { eyebrow: string; title: string; paint?: string[]; children?: ReactNode }) {
  return (
    <section className="relative overflow-hidden bg-mint/60">
      <div className="mx-auto max-w-6xl px-5 pt-36 pb-14 md:pt-44">
        <motion.p className="font-hand text-2xl text-primary" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
          {eyebrow}
        </motion.p>
        <SplitTitle text={title} paint={paint} className="mt-2 max-w-3xl text-5xl leading-[1.02] font-extrabold md:text-7xl" />
        {children && (
          <motion.div className="mt-5 max-w-2xl text-lg" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}>
            {children}
          </motion.div>
        )}
      </div>
      <svg className="absolute -right-10 -bottom-10 h-56 w-56 text-sage md:h-80 md:w-80" viewBox="0 0 64 64" aria-hidden>
        <path d="M18 46c4-16 14-26 30-30-2 14-10 26-26 30" fill="currentColor" />
      </svg>
    </section>
  )
}

/** Endless band of mediums. */
export function Marquee() {
  const items = ['Pencil shading', 'Colour pencils', 'Oil pastels', 'Painting', 'Sketching', 'Colour blending']
  const row = (hidden?: boolean) => (
    <div className="flex shrink-0 items-center gap-8 pr-8" aria-hidden={hidden}>
      {items.map((t) => (
        <span key={t} className="flex items-center gap-8 font-display text-3xl font-bold whitespace-nowrap md:text-5xl">
          {t} <span className="text-leaf">✦</span>
        </span>
      ))}
    </div>
  )
  return (
    <div className="overflow-hidden bg-forest py-6 text-paper">
      <div className="flex w-max animate-marquee">
        {row()}
        {row(true)}
      </div>
    </div>
  )
}

/** Closing call-to-action band used on every page. */
export function CtaBand() {
  return (
    <section className="px-5 py-20">
      <Reveal className="relative mx-auto max-w-5xl overflow-hidden rounded-[2rem] bg-primary px-8 py-14 text-center text-white md:px-16">
        <p className="font-hand text-3xl text-leaf">{join.blossom}</p>
        <h2 className="mt-2 text-4xl font-extrabold text-white md:text-5xl">{join.title}</h2>
        <p className="mx-auto mt-4 max-w-xl text-mint">{join.lead}</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link to="/contact" viewTransition className="rounded-full bg-paper px-7 py-3 font-bold text-forest transition-transform hover:scale-105">
            Book your free trial
          </Link>
        </div>
        <svg className="absolute -top-8 -left-8 h-32 w-32 text-white/10" viewBox="0 0 64 64" aria-hidden>
          <path d="M18 46c4-16 14-26 30-30-2 14-10 26-26 30" fill="currentColor" />
        </svg>
      </Reveal>
    </section>
  )
}

export function Check() {
  return (
    <svg className="mt-0.5 h-5 w-5 shrink-0 text-primary" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M5 12.5l4.5 4.5L19 7" />
    </svg>
  )
}
