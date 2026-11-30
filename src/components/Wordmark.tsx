import { site } from '../content'

// No logo (client's choice): a simple paint-palette mark in the site greens + the studio name.
export function Mark({ className = 'h-11 w-11' }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden>
      <rect width="48" height="48" rx="14" fill="#1E3A2F" />
      <path
        d="M24 9C15.2 9 9 15 9 23.2 9 31.5 15.6 39 23.6 39c2.1 0 3.1-1.3 3.1-2.8 0-.8-.4-1.5-.8-2.1-.5-.7-.5-1.6 0-2.2.5-.6 1.3-.9 2.1-.9h3.4c5 0 8.6-3.8 8.6-8.6C40 15 32.9 9 24 9z"
        fill="#F7FAF5"
      />
      <circle cx="16.5" cy="23.5" r="3" fill="#2F7D5B" />
      <circle cx="19.5" cy="16" r="3" fill="#A8D5BA" />
      <circle cx="27.5" cy="14" r="3" fill="#E7F1CC" stroke="#CBE2D2" />
      <circle cx="33.5" cy="20" r="3" fill="#CBE2D2" />
    </svg>
  )
}

export function Wordmark({ light = false }: { light?: boolean }) {
  const [first, ...rest] = site.name.split(' ')
  return (
    <span className="flex items-center gap-3">
      <Mark />
      <span className="leading-none">
        <span className={`block font-display text-[1.35rem] font-extrabold tracking-tight ${light ? 'text-paper' : 'text-forest'}`}>{first}</span>
        <span className={`mt-1 block text-[0.68rem] font-bold tracking-[0.28em] uppercase ${light ? 'text-leaf' : 'text-primary'}`}>
          {rest.join(' ')}
        </span>
      </span>
    </span>
  )
}
