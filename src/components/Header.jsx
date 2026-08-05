import { Menu, Phone } from 'lucide-react'
import { NavLink } from 'react-router-dom'

import { company, navigation } from '../data/siteContent'

export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-zinc-950/95 text-white backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <NavLink className="flex items-center gap-3" to="/" aria-label="Crazy Framers home">
          <span className="grid h-12 w-12 place-items-center border-2 border-brand-red bg-zinc-900 font-display text-xl font-black text-white shadow-red">
            CF
          </span>
          <span className="leading-none">
            <span className="block font-display text-xl font-black uppercase text-white sm:text-2xl">
              Crazy
            </span>
            <span className="block font-display text-xl font-black uppercase text-zinc-200 sm:text-2xl">
              Framers
            </span>
            <span className="mt-1 block text-[0.65rem] font-black uppercase tracking-[0.18em] text-brand-red">
              {company.tagline}
            </span>
          </span>
        </NavLink>

        <nav className="hidden items-center gap-7 lg:flex" aria-label="Main navigation">
          {navigation.map((item) => (
            <NavLink
              className={({ isActive }) =>
                `text-sm font-black uppercase tracking-wide transition ${isActive ? 'text-brand-red' : 'text-zinc-200 hover:text-brand-red'}`
              }
              to={item.href}
              key={item.href}
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            className="hidden min-h-12 items-center gap-3 bg-brand-red px-5 text-sm font-black uppercase tracking-wide text-white transition hover:bg-red-700 sm:inline-flex"
            href={`tel:${company.phone.replace(/\D/g, '')}`}
          >
            <Phone className="h-5 w-5" strokeWidth={2.6} />
            {company.phone}
          </a>
          <button
            className="grid h-11 w-11 place-items-center border border-white/15 text-white lg:hidden"
            aria-label="Abrir menu"
            type="button"
          >
            <Menu className="h-6 w-6" />
          </button>
        </div>
      </div>
    </header>
  )
}
