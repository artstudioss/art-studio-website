import { Link } from 'react-router'
import { motion, useScroll, useTransform } from 'motion/react'
import { about, artworks, classes, hero, reasons, site, steps, waLink } from '../content'
import { Art, Button, CtaBand, Marquee, Reveal, SplitTitle } from '../components/ui'

function Hero() {
  const { scrollY } = useScroll()
  const y1 = useTransform(scrollY, [0, 600], [0, -80])
  const y2 = useTransform(scrollY, [0, 600], [0, 60])
  const y3 = useTransform(scrollY, [0, 600], [0, -30])
  const [deer, sunrise, , cottage] = artworks

  return (
    <section className="relative overflow-hidden">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 pt-28 pb-20 md:grid-cols-[1.1fr_1fr] md:pt-36">
        <div>
          <motion.p
            className="font-hand text-2xl text-primary md:text-3xl"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
          >
            {hero.eyebrow}
          </motion.p>
          <SplitTitle text={hero.title} paint={['own', 'world']} className="mt-3 text-6xl leading-[1.02] font-extrabold md:text-8xl" />
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 }}>
            <p className="mt-6 max-w-xl text-lg md:text-xl">
              <strong className="text-forest">{site.tagline}.</strong> {hero.intro}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button to="/contact">Book your free trial →</Button>
              <Button href={waLink()} variant="ghost">
                WhatsApp us
              </Button>
            </div>
            <ul className="mt-8 flex flex-wrap gap-2">
              {hero.chips.map((c) => (
                <li key={c} className="rounded-full bg-mint px-4 py-1.5 text-sm font-bold text-forest">
                  {c}
                </li>
              ))}
            </ul>
          </motion.div>
        </div>

        {/* Parallax collage of her artwork */}
        <div className="relative h-[440px] md:h-[560px]">
          <motion.div style={{ y: y1 }} className="absolute top-0 right-0 w-[62%] -rotate-3">
            <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.3, duration: 0.7 }}>
              <Art slug={sunrise.slug} alt={sunrise.title} w={sunrise.w} h={sunrise.h} eager className="rounded-2xl border-8 border-white shadow-2xl shadow-forest/20" />
            </motion.div>
          </motion.div>
          <motion.div style={{ y: y2 }} className="absolute top-[18%] left-0 w-[58%] rotate-[-6deg]">
            <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.5, duration: 0.7 }}>
              <Art slug={deer.slug} alt={deer.title} w={deer.w} h={deer.h} eager className="rounded-2xl border-8 border-white shadow-2xl shadow-forest/20" />
            </motion.div>
          </motion.div>
          <motion.div style={{ y: y3 }} className="absolute bottom-0 left-[22%] w-[55%] rotate-[4deg]">
            <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.7, duration: 0.7 }}>
              <Art slug={cottage.slug} alt={cottage.title} w={cottage.w} h={cottage.h} eager className="rounded-2xl border-8 border-white shadow-2xl shadow-forest/20" />
            </motion.div>
          </motion.div>
          <motion.span
            className="absolute -bottom-4 right-2 rotate-[-8deg] rounded-full bg-forest px-5 py-2 font-hand text-2xl text-paper shadow-lg"
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 1.1, type: 'spring' }}
          >
            Free trial class!
          </motion.span>
        </div>
      </div>
    </section>
  )
}

export default function Home() {
  return (
    <>
      <title>{`${site.name} — Online Art Classes for Kids, Teens & Adults`}</title>
      <Hero />
      <Marquee />

      {/* Intro */}
      <section className="mx-auto max-w-4xl px-5 py-20 text-center md:py-28">
        <Reveal>
          <p className="text-2xl leading-relaxed text-forest md:text-3xl">{hero.body}</p>
          <p className="mt-6 font-hand text-3xl text-primary">{hero.motto} Paint your own world.</p>
        </Reveal>
      </section>

      {/* Classes */}
      <section className="mx-auto max-w-6xl px-5 pb-20">
        <Reveal className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="font-hand text-2xl text-primary">Classes we offer</p>
            <h2 className="text-4xl font-extrabold md:text-5xl">A class for every age</h2>
          </div>
          <Link to="/classes" viewTransition className="font-bold text-primary underline-offset-4 hover:underline">
            See all class details →
          </Link>
        </Reveal>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {classes.map((c, i) => (
            <Reveal key={c.id} delay={i * 0.08}>
              <motion.div
                whileHover={{ rotate: i % 2 ? 1.5 : -1.5, y: -6 }}
                className={`flex h-full flex-col rounded-3xl p-6 ${c.tint}`}
              >
                <span className="self-start rounded-full bg-white/70 px-3 py-1 text-sm font-bold text-forest">{c.label}</span>
                <h3 className="mt-5 text-2xl font-bold">{c.title}</h3>
                <p className="mt-2 flex-1">{c.text}</p>
                <p className="mt-4 text-sm font-bold text-forest">{c.duration} · 1:1 live</p>
                <Link
                  to={`/contact?age=${encodeURIComponent(c.id)}`}
                  viewTransition
                  className="mt-4 rounded-full bg-forest py-2.5 text-center font-bold text-paper transition-colors hover:bg-primary"
                >
                  Book a trial
                </Link>
              </motion.div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section className="mx-auto max-w-6xl px-5 pb-24">
        <Reveal>
          <p className="font-hand text-2xl text-primary">How it works</p>
          <h2 className="text-4xl font-extrabold md:text-5xl">Three simple steps to your first artwork</h2>
        </Reveal>
        <div className="relative mt-14 grid gap-10 md:grid-cols-3 md:gap-8">
          {/* wavy line linking the steps; draws itself on scroll */}
          <svg className="absolute top-8 left-[16%] hidden h-10 w-[68%] md:block" viewBox="0 0 600 40" preserveAspectRatio="none" aria-hidden>
            <motion.path
              d="M0 20 C 100 -5, 200 45, 300 20 S 500 -5, 600 20"
              fill="none"
              stroke="var(--color-leaf)"
              strokeWidth="3"
              initial={{ pathLength: 0 }}
              whileInView={{ pathLength: 1 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 1.4, ease: 'easeInOut' }}
            />
          </svg>
          {steps.map((s, i) => (
            <Reveal key={s.title} delay={0.2 + i * 0.25} className="relative text-center">
              <motion.div
                whileHover={{ rotate: -8, scale: 1.08 }}
                className="mx-auto grid h-16 w-16 place-items-center rounded-2xl bg-forest font-display text-2xl font-extrabold text-paper shadow-lg shadow-forest/20"
              >
                {i + 1}
              </motion.div>
              <h3 className="mt-5 text-2xl font-bold">{s.title}</h3>
              <p className="mx-auto mt-2 max-w-xs">{s.text}</p>
            </Reveal>
          ))}
        </div>
        <Reveal delay={0.9} className="mt-12 text-center">
          <Button to="/contact">Start with step 1 →</Button>
        </Reveal>
      </section>

      {/* Teacher teaser */}
      <section className="bg-mint/50 py-20">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 md:grid-cols-2">
          <Reveal>
            <Art slug={artworks[2].slug} alt={artworks[2].title} w={artworks[2].w} h={artworks[2].h} className="rotate-[-2deg] rounded-2xl border-8 border-white shadow-xl" />
          </Reveal>
          <Reveal delay={0.1}>
            <p className="font-hand text-2xl text-primary">{about.greeting}</p>
            <h2 className="text-4xl font-extrabold md:text-5xl">Meet your art teacher</h2>
            <p className="mt-5 text-lg">{about.paragraphs[0]}</p>
            <blockquote className="mt-6 border-l-4 border-primary pl-4 font-hand text-3xl leading-tight text-forest">{about.quote}</blockquote>
            <div className="mt-8">
              <Button to="/about" variant="ghost">
                Read my story
              </Button>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Why parents love us */}
      <section className="bg-forest py-20 text-leaf">
        <div className="mx-auto max-w-6xl px-5">
          <Reveal>
            <p className="font-hand text-2xl">Why parents & students love our classes</p>
            <h2 className="max-w-2xl text-4xl font-extrabold text-paper md:text-5xl">Learning that feels like play, progress you can see</h2>
          </Reveal>
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {reasons.map((r, i) => (
              <Reveal key={r.title} delay={i * 0.06} className={i < 2 ? 'md:col-span-1' : ''}>
                <div className="h-full rounded-3xl border border-leaf/20 bg-white/5 p-6 transition-colors hover:bg-white/10">
                  <span className="font-display text-5xl font-extrabold text-primary">0{i + 1}</span>
                  <h3 className="mt-3 text-xl font-bold text-paper">{r.title}</h3>
                  <p className="mt-2">{r.text}</p>
                </div>
              </Reveal>
            ))}
            <Reveal delay={0.3}>
              <Link to="/gallery" viewTransition className="group block h-full overflow-hidden rounded-3xl">
                <Art slug={artworks[0].slug} alt="See the gallery" w={artworks[0].w} h={artworks[0].h} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  )
}
