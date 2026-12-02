import { about, artworks, site } from '../content'
import { Art, CtaBand, PageHero, Reveal } from '../components/ui'

export default function About() {
  const [deer, sunrise] = artworks
  const magnolia = artworks.find((a) => a.slug === 'magnolia-vase-colour-pencil')!
  return (
    <>
      <title>{`About the Teacher — ${site.name}`}</title>
      <PageHero eyebrow={about.greeting} title="About your teacher" paint={['teacher']} />

      <section className="mx-auto grid max-w-6xl gap-12 px-5 py-20 md:grid-cols-[1fr_1.3fr]">
        <Reveal>
          {/* TODO(client): swap for the teacher's photo when she sends one */}
          <figure className="sticky top-28">
            <Art slug={magnolia.slug} alt={`${magnolia.title}, colour pencil drawing by ${site.teacher}`} w={magnolia.w} h={magnolia.h} className="aspect-[4/5] w-full rounded-3xl border-8 border-white object-cover shadow-xl" />
            <figcaption className="mt-4 text-center">
              <span className="block font-hand text-3xl text-primary">{site.teacher}</span>
              Art Educator
            </figcaption>
          </figure>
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
