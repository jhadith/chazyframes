import { Menu, Phone, X } from 'lucide-react'
import { NavLink } from 'react-router-dom'
import { useState, useEffect } from 'react'

import { company, navigation } from '../data/siteContent'

export function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  // Disable body scroll when menu is open
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = 'unset'
    }
    return () => {
      document.body.style.overflow = 'unset'
    }
  }, [isMobileMenuOpen])

  return (
    <>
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
            onClick={() => setIsMobileMenuOpen(true)}
          >
            <Menu className="h-6 w-6" />
          </button>
        </div>
      </div>
    </header>

      {/* Mobile Menu Backdrop */}
      <div
        className={`fixed inset-0 z-[90] bg-black/60 backdrop-blur-sm transition-opacity duration-300 lg:hidden ${
          isMobileMenuOpen ? 'opacity-100 visible' : 'opacity-0 invisible pointer-events-none'
        }`}
        onClick={() => setIsMobileMenuOpen(false)}
        aria-hidden="true"
      />

      {/* Mobile Menu Drawer */}
      <div
        className={`fixed inset-y-0 right-0 z-[100] flex w-[85%] max-w-sm flex-col border-l border-white/10 bg-zinc-950 transition-transform duration-300 ease-out lg:hidden ${
          isMobileMenuOpen ? 'translate-x-0 shadow-2xl' : 'translate-x-full'
        }`}
      >
        <div className="flex items-center justify-end px-4 py-3 sm:px-6">
          <button
            className="grid h-11 w-11 place-items-center border border-zinc-800 bg-zinc-900 text-zinc-400 transition hover:border-brand-red hover:bg-brand-red hover:text-white"
            aria-label="Cerrar menu"
            type="button"
            onClick={() => setIsMobileMenuOpen(false)}
          >
            <X className="h-6 w-6" />
          </button>
        </div>
        
        <nav className="flex flex-1 flex-col items-start gap-6 overflow-y-auto px-8 pt-8 pb-20" aria-label="Mobile navigation">
          {navigation.map((item) => (
            <NavLink
              className={({ isActive }) =>
                `block font-display text-xl font-black uppercase tracking-wide transition-colors ${
                  isActive ? 'text-brand-red' : 'text-zinc-200 hover:text-white'
                }`
              }
              to={item.href}
              key={item.href}
              onClick={() => setIsMobileMenuOpen(false)}
            >
              {item.label}
            </NavLink>
          ))}
          <div className="mt-8 w-full border-t border-zinc-800 pt-8">
            <a
              className="flex w-full items-center justify-center gap-3 border border-brand-red bg-brand-red/10 px-6 py-4 font-display text-lg font-black uppercase tracking-wide text-brand-red transition hover:bg-brand-red hover:text-white"
              href={`tel:${company.phone.replace(/\D/g, '')}`}
              onClick={() => setIsMobileMenuOpen(false)}
            >
              <Phone className="h-5 w-5" strokeWidth={2.6} />
              Call us
            </a>
          </div>
        </nav>
      </div>
    </>
  )
}
