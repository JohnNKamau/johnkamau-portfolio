import { contact } from '../data/portfolio'
import { Link } from 'react-router-dom'

const currentYear = new Date().getFullYear()

export default function Footer() {
  return (
    <footer className="mx-auto flex w-[min(1160px,calc(100%-40px))] flex-col gap-5 border-t border-line py-6 sm:w-[min(1160px,calc(100%-64px))] sm:flex-row sm:items-center sm:justify-between">
      <Link aria-label="Back to home" className="flex items-center gap-2 text-[11px] font-bold" to="/">
        <span className="font-display text-xl leading-none tracking-[-0.1em]">
          J<span className="text-forest">.</span>
        </span>
        John Kamau
      </Link>
      <span className="font-mono text-[8px] tracking-wide text-muted">
        © {currentYear} JOHN KAMAU. MADE WITH CARE.
      </span>
      <div className="flex gap-5 font-mono text-[9px] tracking-wide text-muted">
        <a className="hover:text-ink" href={contact.github} rel="noreferrer" target="_blank">
          GITHUB ↗
        </a>
        <a className="hover:text-ink" href={contact.phoneHref}>
          PHONE ↗
        </a>
      </div>
    </footer>
  )
}
