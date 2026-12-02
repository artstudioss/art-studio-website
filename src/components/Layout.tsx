import { useEffect, useState } from 'react'
import { Link, Outlet, useLocation } from 'react-router'
import { AnimatePresence, motion, MotionConfig, useMotionValueEvent, useReducedMotion, useScroll, useSpring } from 'motion/react'
import { ReactLenis, useLenis } from 'lenis/react'
import { nav, site, waLink } from '../content'
import { Wordmark } from './Wordmark'
import { Button } from './ui'
import PaintCursor from './PaintCursor'

function ScrollToTop() {
  const { pathname } = useLocation()
  const lenis = useLenis()
  useEffect(() => {
    window.scrollTo(0, 0)
    lenis?.scrollTo(0, { immediate: true })
  }, [pathname, lenis])
  return null
}

const isActive = (to: string, pathname: string) => (to === '/' ? pathname === '/' : pathname.startsWith(to))

function MobileMenu({ onClose }: { onClose: () => void }) {
  const { pathname } = useLocation()
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    addEventListener('keydown', onKey)
    return () => removeEventListener('keydown', onKey)
  }, [onClose])

  return (
    <motion.div
      id="mobile-nav"
      className="fixed inset-0 z-50 flex flex-col bg-forest px-6 pt-5 pb-8 text-paper lg:hidden"
      initial={{ clipPath: 'circle(0% at calc(100% - 44px) 40px)' }}
      animate={{ clipPath: 'circle(150% at calc(100% - 44px) 40px)' }}
      exit={{ clipPath: 'circle(0% at calc(100% - 44px) 40px)' }}
      transition={{ duration: 0.5, ease: [0.7, 0, 0.2, 1] }}
    >
      <div className="flex items-center justify-between">
        <Link to="/" viewTransition onClick={onClose} aria-label={`${site.name} home`}>
          <Wordmark light />
        </Link>
        <button onClick={onClose} aria-label="Close menu" className="grid h-12 w-12 place-items-center rounded-full bg-paper/10 text-paper">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
            <path d="M6 6l12 12M18 6L6 18" />
          </svg>
        </button>
      </div>
      <nav aria-label="Mobile" className="mt-10 flex-1">
        {nav.map((n, i) => (
          <motion.div key={n.to} initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.15 + i * 0.05 }}>
            <Link
              to={n.to}
              viewTransition
              onClick={onClose}
              aria-current={isActive(n.to, pathname) ? 'page' : undefined}
              className="group flex items-baseline gap-4 border-b border-paper/10 py-3.5"
            >
              <span className="font-hand text-xl text-leaf">0{i + 1}</span>
              <span className={`font-display text-4xl font-bold ${isActive(n.to, pathname) ? 'text-leaf' : 'text-paper'}`}>{n.label}</span>
            </Link>
          </motion.div>
        ))}
      </nav>
      <motion.div className="grid gap-3" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}>
        <Link to="/contact" viewTransition onClick={onClose} className="rounded-full bg-paper py-3.5 text-center font-bold text-forest">
          Book your free trial
        </Link>
        <a href={waLink()} target="_blank" rel="noreferrer" className="rounded-full py-3.5 text-center font-bold text-leaf ring-2 ring-leaf/40">
          WhatsApp us
        </a>
      </motion.div>
    </motion.div>
  )
}

function Header() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { pathname } = useLocation()
  const lenis = useLenis()
  const { scrollY } = useScroll()
  useMotionValueEvent(scrollY, 'change', (y) => setScrolled(y > 20))
  useEffect(() => setOpen(false), [pathname])
  useEffect(() => {
    if (open) lenis?.stop()
    else lenis?.start()
    document.documentElement.style.overflow = open ? 'hidden' : ''
  }, [open, lenis])

  return (
    <header className="sticky top-0 z-50 -mb-[76px] px-3 pt-3">
      <div
        className={`mx-auto flex max-w-6xl items-center justify-between gap-4 rounded-full py-2 pr-2 pl-3 transition-all duration-300 ${
          scrolled ? 'bg-white/85 shadow-lg shadow-forest/10 ring-1 ring-forest/10 backdrop-blur-md' : 'bg-transparent'
        }`}
      >
        <Link to="/" viewTransition aria-label={`${site.name} home`} className="shrink-0">
          <Wordmark />
        </Link>

        <nav aria-label="Main" className="hidden items-center rounded-full bg-mint/70 p-1 lg:flex">
          {nav.map((n) => {
            const active = isActive(n.to, pathname)
            return (
              <Link
                key={n.to}
                to={n.to}
                viewTransition
                aria-current={active ? 'page' : undefined}
                className={`relative isolate rounded-full px-4 py-2 text-[0.95rem] font-bold transition-colors ${active ? 'text-paper' : 'text-forest hover:text-primary'}`}
              >
                {active && (
                  <motion.span layoutId="nav-pill" className="absolute inset-0 -z-10 rounded-full bg-forest" transition={{ type: 'spring', stiffness: 400, damping: 32 }} />
                )}
                {n.label}
              </Link>
            )
          })}
        </nav>

        <div className="flex items-center gap-2">
          <div className="hidden sm:block">
            <Button to="/contact">Book free trial</Button>
          </div>
          <button
            className="grid h-12 w-12 place-items-center rounded-full bg-forest text-paper lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label="Open menu"
            onClick={() => setOpen(true)}
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
              <path d="M4 8h16M4 16h10" />
            </svg>
          </button>
        </div>
      </div>
      <AnimatePresence>{open && <MobileMenu onClose={() => setOpen(false)} />}</AnimatePresence>
    </header>
  )
}

function Footer() {
  return (
    <footer className="bg-forest pb-24 text-leaf md:pb-0">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 md:grid-cols-3">
        <div>
          <Wordmark light />
          <p className="mt-3 max-w-xs">{site.tagline}. Personalised 1:1 live classes.</p>
          <p className="mt-4 font-hand text-2xl text-paper">Let creativity blossom!</p>
        </div>
        <nav aria-label="Footer" className="grid grid-cols-2 gap-2">
          {nav.map((n) => (
            <Link key={n.to} to={n.to} viewTransition className="hover:text-paper">
              {n.label}
            </Link>
          ))}
        </nav>
        <div className="space-y-2">
          <a href={waLink()} target="_blank" rel="noreferrer" className="block hover:text-paper">
            WhatsApp: {site.phone}
          </a>
          {site.email && (
            <a href={`mailto:${site.email}`} className="block hover:text-paper">
              {site.email}
            </a>
          )}
          {site.instagram && (
            <a href={site.instagram} target="_blank" rel="noreferrer" className="block hover:text-paper">
              Instagram
            </a>
          )}
          <p>Payments: Bank transfer & UPI</p>
        </div>
      </div>
      <div className="border-t border-leaf/20 px-5 py-5 text-center text-sm">
        © {new Date().getFullYear()} {site.name} · Website by StaffArc
      </div>
    </footer>
  )
}

/** Thin green bar at the very top showing how far down the page you are. */
function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 200, damping: 30 })
  return <motion.div style={{ scaleX }} className="fixed inset-x-0 top-0 z-[55] h-1 origin-left bg-gradient-to-r from-primary to-leaf" aria-hidden />
}

function WhatsAppFab() {
  return (
    <a
      href={waLink()}
      target="_blank"
      rel="noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed right-5 bottom-24 z-40 grid h-14 w-14 place-items-center rounded-full bg-[#25D366] text-white shadow-lg shadow-forest/20 transition-transform hover:scale-110 md:bottom-6"
    >
      <svg width="30" height="30" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
        <path d="M17.5 14.4c-.3-.1-1.8-.9-2-1-.3-.1-.5-.1-.7.1-.2.3-.8 1-.9 1.2-.2.2-.3.2-.6.1-.3-.1-1.3-.5-2.4-1.5-.9-.8-1.5-1.8-1.7-2.1-.2-.3 0-.5.1-.6l.4-.5c.2-.2.2-.3.3-.5.1-.2 0-.4 0-.5l-.9-2.2c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.5s1.1 2.9 1.2 3.1c.1.2 2.1 3.2 5.1 4.5.7.3 1.3.5 1.7.6.7.2 1.4.2 1.9.1.6-.1 1.8-.7 2-1.4.2-.7.2-1.3.2-1.4-.1-.2-.3-.3-.6-.4zM12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2c-1.5 0-3-.4-4.3-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2z" />
      </svg>
    </a>
  )
}

function MobileCtaBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-forest/10 bg-paper/90 p-3 backdrop-blur-md md:hidden">
      <Link
        to="/contact"
        viewTransition
        className="block rounded-full bg-primary py-3 text-center font-bold text-white active:bg-primary-dark"
      >
        Book your free trial class
      </Link>
    </div>
  )
}

export default function Layout() {
  const reduce = useReducedMotion()
  const page = (
    <MotionConfig reducedMotion="user">
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:rounded focus:bg-paper focus:p-2">
        Skip to content
      </a>
      <ScrollToTop />
      <ScrollProgress />
      <Header />
      <main id="main">
        <Outlet />
      </main>
      <Footer />
      <WhatsAppFab />
      <MobileCtaBar />
      {!reduce && <PaintCursor />}
    </MotionConfig>
  )
  return reduce ? page : <ReactLenis root options={{ lerp: 0.1 }}>{page}</ReactLenis>
}
