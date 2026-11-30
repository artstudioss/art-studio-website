import { useLayoutEffect, useRef, useState } from 'react'
import { Link } from 'react-router'
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react'
import { artworks, classes, included, learn, site } from '../content'
import { Art, Check, CtaBand, PageHero, Reveal } from '../components/ui'

function MediumCard({ m, i }: { m: (typeof learn)[number]; i: number }) {
  const a = artworks.find((x) => x.slug === m.art)
  return (
    <article className="flex w-[80vw] shrink-0 flex-col overflow-hidden rounded-3xl bg-white shadow-xl shadow-forest/10 md:w-[42vw] lg:w-[34vw]">
      <div className="aspect-[4/3] overflow-hidden">
        {a ? (
          <Art slug={a.slug} alt={`${m.medium} example: ${a.title}`} w={a.w} h={a.h} className="h-full w-full object-cover" />
        ) : (
          <div className={`grid h-full place-items-center ${i === 0 ? 'hatch' : 'crosshatch'}`}>
            <span className="rounded-full bg-paper/90 px-4 py-1 font-hand text-2xl text-forest">{m.medium}</span>
          </div>
        )}
      </div>
      <div className="p-6">
        <span className="font-display text-sm font-bold text-primary">0{i + 1}</span>
        <h3 className="text-2xl font-bold">{m.medium}</h3>
        <p className="mt-2">{m.text}</p>
      </div>
    </article>
  )
}

/** Pinned section; cards slide sideways as you scroll down. Falls back to a plain grid when motion is reduced. */
function LearnScroller() {
  const reduce = useReducedMotion()
  const section = useRef<HTMLElement>(null)
  const track = useRef<HTMLDivElement>(null)
  const [distance, setDistance] = useState(0)
  const { scrollYProgress } = useScroll({ target: section, offset: ['start start', 'end end'] })
  const x = useTransform(scrollYProgress, [0, 1], [0, -distance])

  useLayoutEffect(() => {
    const measure = () => track.current && setDistance(Math.max(0, track.current.scrollWidth - innerWidth))
    measure()
    addEventListener('resize', measure)
    return () => removeEventListener('resize', measure)
  }, [])

  const heading = (
    <div className="mx-auto max-w-6xl px-5">
      <p className="font-hand text-2xl text-primary">What you will learn</p>
      <h2 className="text-4xl font-extrabold md:text-5xl">Four mediums, one creative journey</h2>
      <p className="mt-3 max-w-xl">Our classes offer a variety of techniques and mediums to help students develop their artistic abilities.</p>
    </div>
  )

  if (reduce)
    return (
      <section className="py-20">
        {heading}
        <div className="mx-auto mt-10 grid max-w-6xl gap-6 px-5 md:grid-cols-2 [&>article]:w-auto">
          {learn.map((m, i) => (
            <MediumCard key={m.medium} m={m} i={i} />
          ))}
        </div>
      </section>
    )

  return (
    <section ref={section} style={{ height: `calc(100vh + ${distance}px)` }} className="relative bg-mint/50">
      <div className="sticky top-0 flex h-screen flex-col justify-center gap-8 overflow-hidden pt-16">
        {heading}
        <motion.div ref={track} style={{ x }} className="flex w-max gap-6 px-5 md:px-[max(1.25rem,calc((100vw-72rem)/2+1.25rem))]">
          {learn.map((m, i) => (
            <MediumCard key={m.medium} m={m} i={i} />
          ))}
        </motion.div>
      </div>
    </section>
  )
}

export default function Classes() {
  return (
    <>
      <title>{`Art Classes for Ages 5 to Adult — ${site.name}`}</title>
      <PageHero eyebrow="Classes we offer" title="Art classes for every age" paint={['every', 'age']}>
        Personalised one-to-one online classes, on weekdays and weekends. Ages 5–7 have 45-minute sessions; ages 8 and above have 60-minute sessions.
      </PageHero>

      <section className="mx-auto max-w-6xl space-y-6 px-5 py-20">
        {classes.map((c, i) => (
          <Reveal key={c.id}>
            <div className={`grid items-center gap-6 rounded-3xl p-8 md:grid-cols-[auto_1fr_auto] md:p-10 ${c.tint}`}>
              <div className="font-display text-6xl font-extrabold text-forest md:w-48">{c.label.replace('Age ', '')}</div>
              <div>
                <p className="font-hand text-2xl text-primary">{c.title}</p>
                <h2 className="text-2xl font-bold md:text-3xl">{c.text}</h2>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {[c.duration, ...c.mediums].map((t) => (
                    <li key={t} className="rounded-full bg-white/70 px-3 py-1 text-sm font-bold text-forest">
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
              <Link
                to={`/contact?age=${encodeURIComponent(c.id)}`}
                viewTransition
                className="rounded-full bg-forest px-6 py-3 text-center font-bold text-paper transition-colors hover:bg-primary"
                aria-label={`Book a free trial for ${c.label}`}
              >
                Book a trial
              </Link>
              <span className="sr-only">Class {i + 1} of {classes.length}</span>
            </div>
          </Reveal>
        ))}
      </section>

      <LearnScroller />

      <section className="mx-auto grid max-w-6xl gap-12 px-5 py-20 md:grid-cols-2">
        <Reveal>
          <p className="font-hand text-2xl text-primary">What's included?</p>
          <h2 className="text-4xl font-extrabold">Everything you need to grow</h2>
          <ul className="mt-8 space-y-4 text-lg">
            {included.map((t) => (
              <li key={t} className="flex gap-3">
                <Check /> {t}
              </li>
            ))}
          </ul>
        </Reveal>
        <Reveal delay={0.1}>
          <div className="h-full rounded-3xl bg-forest p-8 text-leaf md:p-10">
            <p className="font-hand text-3xl">Free trial session</p>
            <h3 className="mt-2 text-3xl font-extrabold text-paper">Available for all new students!</h3>
            <p className="mt-4">
              Weekday and weekend sessions available. Materials to begin with: drawing pencils, colour pencils and oil pastels — anything more is suggested for each artwork.
            </p>
            <Link to="/contact" viewTransition className="mt-8 inline-block rounded-full bg-paper px-6 py-3 font-bold text-forest transition-transform hover:scale-105">
              Book your free trial →
            </Link>
          </div>
        </Reveal>
      </section>

      <CtaBand />
    </>
  )
}
