import { useState } from 'react'
import { NavLink } from 'react-router-dom'

const links = [
  { label: 'Home', to: '/' },
  { label: 'Projects', to: '/projects' },
  { label: 'Experience', to: '/experience' },
  { label: 'Contact', to: '/contact' },
]

const linkClass = ({ isActive }) =>
  `transition-colors hover:text-forest ${isActive ? 'text-forest' : 'text-ink'}`

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className="relative z-20 mx-auto flex h-[76px] w-[min(1160px,calc(100%-40px))] items-center justify-between border-b border-line sm:h-[88px] sm:w-[min(1280px,calc(100%-64px))]">
      <NavLink
        aria-label="John Kamau, home"
        className="flex items-center gap-2.5 text-[13px] font-bold tracking-tight"
        onClick={() => setMenuOpen(false)}
        to="/"
      >
        <span className="font-display text-2xl leading-none tracking-[-0.1em]">
          J<span className="text-forest">.</span>
        </span>
        <span>John Kamau</span>
      </NavLink>

      <button
        aria-controls="primary-navigation"
        aria-expanded={menuOpen}
        aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}
        className="flex size-10 flex-col items-center justify-center gap-1.5 border border-line sm:hidden"
        onClick={() => setMenuOpen((open) => !open)}
        type="button"
      >
        <span className={`h-px w-4 bg-ink transition-transform ${menuOpen ? 'translate-y-[4px] rotate-45' : ''}`} />
        <span className={`h-px w-4 bg-ink transition-transform ${menuOpen ? '-translate-y-[4px] -rotate-45' : ''}`} />
      </button>

      <nav
        aria-label="Main navigation"
        className={`${menuOpen ? 'flex' : 'hidden'} absolute left-[-20px] right-[-20px] top-[75px] flex-col border-b border-line bg-paper px-5 pb-5 sm:static sm:flex sm:flex-row sm:items-center sm:gap-8 sm:border-0 sm:bg-transparent sm:p-0`}
        id="primary-navigation"
      >
        {links.map(({ label, to }) => (
          <NavLink
            className={({ isActive }) =>
              `${linkClass({ isActive })} border-b border-line py-3 text-[12px] font-semibold sm:border-0 sm:py-0`
            }
            end={to === '/'}
            key={to}
            onClick={() => setMenuOpen(false)}
            to={to}
          >
            {label}
          </NavLink>
        ))}
        <NavLink
          className="mt-3 flex items-center justify-between border border-ink px-4 py-3 text-[12px] font-semibold sm:mt-0 sm:gap-5"
          onClick={() => setMenuOpen(false)}
          to="/contact"
        >
          Let’s talk <span aria-hidden="true">↗</span>
        </NavLink>
      </nav>
    </header>
  )
}
