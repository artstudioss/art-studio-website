import { site } from '../content'
import { Button } from '../components/ui'

export default function NotFound() {
  return (
    <section className="mx-auto max-w-xl px-5 py-32 text-center">
      <title>{`Page not found — ${site.name}`}</title>
      <p className="font-hand text-3xl text-primary">Oops, a blank canvas!</p>
      <h1 className="mt-2 text-6xl font-extrabold">404</h1>
      <p className="mt-4 text-lg">This page doesn't exist — but your next artwork can.</p>
      <div className="mt-8">
        <Button to="/">Back to home</Button>
      </div>
    </section>
  )
}
