import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { art, artworks, site } from '../content'
import { CtaBand, PageHero } from '../components/ui'

const filters = ['All', ...new Set(artworks.map((a) => a.medium))]

export default function Gallery() {
  const [filter, setFilter] = useState('All')
  const [open, setOpen] = useState<string | null>(null)
  const shown = artworks.filter((a) => filter === 'All' || a.medium === filter)
  const current = artworks.find((a) => a.slug === open)

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(null)
    addEventListener('keydown', onKey)
    document.documentElement.style.overflow = 'hidden'
    return () => {
      removeEventListener('keydown', onKey)
      document.documentElement.style.overflow = ''
    }
  }, [open])

  return (
    <>
      <title>{`Gallery — ${site.name}`}</title>
      <PageHero eyebrow="Gallery" title="Every artwork is special" paint={['special']}>
        Paintings, oil pastels, pencil shading and colour pencil work by {site.teacher}. Student artwork coming soon.
      </PageHero>

      <section className="mx-auto max-w-6xl px-5 py-16">
        <div role="group" aria-label="Filter by medium" className="flex flex-wrap gap-2">
          {filters.map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              aria-pressed={filter === f}
              className={`relative isolate rounded-full px-5 py-2 font-bold transition-colors ${filter === f ? 'text-paper' : 'text-forest hover:bg-mint'}`}
            >
              {filter === f && <motion.span layoutId="pill" className="absolute inset-0 -z-10 rounded-full bg-forest" />}
              {f}
            </button>
          ))}
        </div>

        <motion.ul layout className="mt-10 columns-1 gap-6 sm:columns-2 [&>li]:mb-6">
          <AnimatePresence mode="popLayout">
            {shown.map((a) => (
              <motion.li
                key={a.slug}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className="break-inside-avoid"
              >
                <button onClick={() => setOpen(a.slug)} className="group block w-full text-left" aria-label={`Open ${a.title}`}>
                  <motion.img
                    layoutId={`art-${a.slug}`}
                    src={art(a.slug)}
                    width={a.w}
                    height={a.h}
                    alt={a.title}
                    loading="lazy"
                    className="w-full rounded-2xl border-8 border-white shadow-lg transition-shadow group-hover:shadow-2xl"
                  />
                  <span className="mt-3 flex items-baseline justify-between">
                    <span className="font-display text-lg font-bold text-forest">{a.title}</span>
                    <span className="font-hand text-xl text-primary">{a.medium}</span>
                  </span>
                </button>
              </motion.li>
            ))}
          </AnimatePresence>
        </motion.ul>
      </section>

      <AnimatePresence>
        {current && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={current.title}
            className="fixed inset-0 z-50 grid place-items-center bg-forest/90 p-4 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(null)}
          >
            <motion.img
              layoutId={`art-${current.slug}`}
              src={art(current.slug)}
              srcSet={`${art(current.slug)} 800w, ${art(current.slug, 1600)} 1600w`}
              sizes="90vw"
              alt={current.title}
              style={{ aspectRatio: `${current.w}/${current.h}`, width: `min(100%, calc(80vh * ${current.w / current.h}))` }}
              className="rounded-xl border-8 border-white"
              onClick={(e) => e.stopPropagation()}
            />
            <p className="mt-3 font-hand text-2xl text-paper">
              {current.title} · {current.medium}
            </p>
            <button autoFocus className="absolute top-4 right-4 rounded-full bg-paper px-4 py-2 font-bold text-forest" onClick={() => setOpen(null)}>
              Close ✕
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      <CtaBand />
    </>
  )
}
