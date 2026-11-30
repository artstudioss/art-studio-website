import { about, artworks, site } from '../content'
import { Art, CtaBand, PageHero, Reveal } from '../components/ui'

export default function About() {
  const [deer, sunrise] = artworks
  return (
    <>
      <title>{`About the Teacher — ${site.name}`}</title>
      <PageHero eyebrow={about.greeting} title="About your teacher" paint={['teacher']} />

      <section className="mx-auto grid max-w-6xl gap-12 px-5 py-20 md:grid-cols-[1fr_1.3fr]">
        <Reveal>
          {/* TODO(client): replace with the teacher's photo */}
          <div className="sticky top-28">
            <div className="grid aspect-[4/5] place-items-center rounded-3xl bg-sage">
              <div className="text-center">
                <span className="font-display text-7xl font-extrabold text-forest">SN</span>
                <p className="mt-2 font-hand text-2xl text-primary">{site.teacher}</p>
                <p className="text-sm">Art Educator</p>
              </div>
            </div>
          </div>
        </Reveal>
        <div className="space-y-6 text-lg leading-relaxed">
          {about.paragraphs.map((p, i) => (
            <Reveal key={i} delay={i * 0.05}>
              <p className={i === 0 ? 'text-2xl text-forest' : ''}>{p}</p>
            </Reveal>
          ))}
          <Reveal>
            <blockquote className="mt-10 rounded-3xl bg-mint p-8 font-hand text-4xl leading-tight text-forest">“{about.quote}”</blockquote>
          </Reveal>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-6 px-5 md:grid-cols-2">
        <Reveal>
          <figure>
            <Art slug={deer.slug} alt={deer.title} w={deer.w} h={deer.h} className="rounded-2xl border-8 border-white shadow-xl" />
            <figcaption className="mt-3 font-hand text-xl">{deer.title} · watercolour</figcaption>
          </figure>
        </Reveal>
        <Reveal delay={0.1}>
          <figure className="md:mt-20">
            <Art slug={sunrise.slug} alt={sunrise.title} w={sunrise.w} h={sunrise.h} className="max-h-[640px] w-auto rounded-2xl border-8 border-white shadow-xl" />
            <figcaption className="mt-3 font-hand text-xl">{sunrise.title} · watercolour</figcaption>
          </figure>
        </Reveal>
      </section>

      <CtaBand />
    </>
  )
}
