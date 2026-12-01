import { useSearchParams } from 'react-router'
import { classes, join, site, waLink } from '../content'
import { Check, PageHero, Reveal } from '../components/ui'

const field = 'mt-1 w-full rounded-xl border-0 bg-white px-4 py-3 text-forest ring-1 ring-forest/15 focus:ring-2 focus:ring-primary focus:outline-none'

export default function Contact() {
  const [params] = useSearchParams()
  const age = params.get('age') ?? ''

  // No backend: the form builds a WhatsApp message and opens the chat.
  const submit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const d = new FormData(e.currentTarget)
    const group = classes.find((c) => c.id === d.get('age'))?.label ?? 'Not sure'
    const text = [
      `Hi! I'd like to book a free trial art class.`,
      `Name: ${d.get('name')}`,
      d.get('student') ? `Student: ${d.get('student')}` : '',
      `Age group: ${group}`,
      `Preferred days: ${d.get('days')}`,
      d.get('message') ? `Message: ${d.get('message')}` : '',
    ]
      .filter(Boolean)
      .join('\n')
    window.open(waLink(text), '_blank', 'noopener')
  }

  return (
    <>
      <title>{`Book a Free Trial — ${site.name}`}</title>
      <PageHero eyebrow="Join our classes" title="Ready to begin your creative journey?" paint={['creative', 'journey?']}>
        {join.lead}
      </PageHero>

      <section className="mx-auto grid max-w-6xl gap-12 px-5 py-16 md:grid-cols-[1fr_1.1fr]">
        <Reveal>
          <p className="text-lg">{join.body}</p>
          <p className="mt-6 font-hand text-3xl text-primary">{join.blossom}</p>
          <ul className="mt-6 space-y-3 text-lg">
            {join.points.map((p) => (
              <li key={p} className="flex gap-3">
                <Check /> {p}
              </li>
            ))}
          </ul>
          <p className="mt-8 font-bold text-forest">{join.cta}</p>
          <a href={waLink()} target="_blank" rel="noreferrer" className="mt-4 inline-flex items-center gap-2 rounded-full bg-[#25D366] px-6 py-3 font-bold text-forest">
            Chat on WhatsApp
          </a>
          <dl className="mt-6 grid gap-2 text-lg">
            <div className="flex gap-2">
              <dt className="font-bold text-forest">WhatsApp:</dt>
              <dd>
                <a href={waLink()} target="_blank" rel="noreferrer" className="text-primary underline-offset-4 hover:underline">
                  {site.phone}
                </a>
              </dd>
            </div>
            <div className="flex gap-2">
              <dt className="font-bold text-forest">Email:</dt>
              <dd>
                <a href={`mailto:${site.email}`} className="text-primary underline-offset-4 hover:underline">
                  {site.email}
                </a>
              </dd>
            </div>
          </dl>
        </Reveal>

        <Reveal delay={0.1}>
          <form onSubmit={submit} className="rounded-3xl bg-mint/70 p-6 md:p-8">
            <h2 className="text-3xl font-extrabold">Book your free trial</h2>
            <p className="mt-1 text-sm">Sends your details to us on WhatsApp — we'll reply to fix a time.</p>
            <div className="mt-6 grid gap-4">
              <label className="font-bold text-forest">
                Your name
                <input name="name" required autoComplete="name" className={field} />
              </label>
              <label className="font-bold text-forest">
                Student's name <span className="font-normal">(if booking for your child)</span>
                <input name="student" className={field} />
              </label>
              <label className="font-bold text-forest">
                Age group
                <select name="age" defaultValue={age} required className={field}>
                  <option value="" disabled>
                    Choose an age group
                  </option>
                  {classes.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.label} — {c.title}
                    </option>
                  ))}
                </select>
              </label>
              <fieldset>
                <legend className="font-bold text-forest">Preferred days</legend>
                <div className="mt-2 flex flex-wrap gap-2">
                  {['Weekdays', 'Weekends', 'Either'].map((d, i) => (
                    <label key={d} className="cursor-pointer">
                      <input type="radio" name="days" value={d} defaultChecked={i === 2} className="peer sr-only" />
                      <span className="block rounded-full bg-white px-4 py-2 font-bold text-forest ring-1 ring-forest/15 peer-checked:bg-forest peer-checked:text-paper peer-focus-visible:ring-2 peer-focus-visible:ring-primary">
                        {d}
                      </span>
                    </label>
                  ))}
                </div>
              </fieldset>
              <label className="font-bold text-forest">
                Message <span className="font-normal">(optional)</span>
                <textarea name="message" rows={3} className={field} />
              </label>
              <button className="mt-2 rounded-full bg-primary py-3.5 font-bold text-white shadow-lg shadow-primary/25 transition-colors hover:bg-primary-dark">
                Send on WhatsApp →
              </button>
            </div>
          </form>
        </Reveal>
      </section>
    </>
  )
}
