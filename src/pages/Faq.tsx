import { faqs, site, waLink } from '../content'
import { Button, CtaBand, PageHero, Reveal } from '../components/ui'

export default function Faq() {
  return (
    <>
      <title>{`FAQ — ${site.name}`}</title>
      <PageHero eyebrow="Frequently asked questions" title="Good questions, simple answers" paint={['simple', 'answers']} />
      <section className="mx-auto max-w-3xl px-5 py-16">
        <div className="space-y-3">
          {faqs.map((f, i) => (
            <Reveal key={f.q} delay={Math.min(i, 5) * 0.04}>
              <details className="group rounded-2xl bg-white p-1 shadow-sm ring-1 ring-forest/10 open:bg-mint/60" open={i === 0}>
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 rounded-xl px-5 py-4 font-display text-lg font-bold text-forest [&::-webkit-details-marker]:hidden">
                  {f.q}
                  <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-mint text-primary transition-transform duration-300 group-open:rotate-45 group-open:bg-primary group-open:text-white" aria-hidden>
                    +
                  </span>
                </summary>
                <p className="px-5 pb-5 text-lg">{f.a}</p>
              </details>
            </Reveal>
          ))}
        </div>
        <Reveal className="mt-12 text-center">
          <p className="font-hand text-2xl text-primary">Still have a question?</p>
          <div className="mt-3">
            <Button href={waLink('Hi! I have a question about the art classes.')}>Ask on WhatsApp</Button>
          </div>
        </Reveal>
      </section>
      <CtaBand />
    </>
  )
}
