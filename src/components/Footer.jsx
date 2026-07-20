import { Camera, Globe2 } from 'lucide-react'

import { areas, company, contactItems, navigation } from '../data/siteContent'

export function Footer() {
  return (
    <footer id="contacto" className="bg-zinc-950 px-4 py-12 text-white sm:px-6 lg:px-8">
      <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-2 lg:grid-cols-[1.35fr_0.8fr_0.9fr_1.2fr]">
        <div>
          <div className="flex items-center gap-3">
            <span className="grid h-12 w-12 place-items-center border-2 border-brand-red bg-zinc-900 font-display text-xl font-black text-white">
              CF
            </span>
            <div>
              <p className="font-display text-2xl font-black uppercase leading-none">{company.name}</p>
              <p className="mt-1 text-xs font-black uppercase tracking-[0.18em] text-brand-red">
                {company.tagline}
              </p>
            </div>
          </div>
          <p className="mt-5 max-w-sm text-sm leading-6 text-zinc-400">
            Framing profesional para proyectos residenciales y comerciales. Built strong. Built right.
          </p>
          <div className="mt-5 flex gap-3">
            {[Globe2, Camera].map((Icon, index) => (
              <a
                aria-label={index === 0 ? 'Facebook' : 'Instagram'}
                className="grid h-10 w-10 place-items-center bg-brand-red text-white transition hover:bg-red-700"
                href="#contacto"
                key={index}
              >
                <Icon className="h-5 w-5" />
              </a>
            ))}
          </div>
        </div>

        <FooterColumn title="Quick links">
          {navigation.map((item) => (
            <a className="block text-sm text-zinc-300 transition hover:text-brand-red" href={item.href} key={item.href}>
              {item.label}
            </a>
          ))}
        </FooterColumn>

        <FooterColumn title="Serving areas">
          {areas.map((area) => (
            <span className="block text-sm text-zinc-300" key={area}>
              {area}
            </span>
          ))}
        </FooterColumn>

        <FooterColumn title="Contact us">
          {contactItems.map(({ label, href, Icon }) => (
            <a className="flex gap-3 text-sm text-zinc-300 transition hover:text-brand-red" href={href} key={label}>
              <Icon className="mt-0.5 h-4 w-4 shrink-0 text-brand-red" />
              <span>{label}</span>
            </a>
          ))}
        </FooterColumn>
      </div>
      <p className="mx-auto mt-10 max-w-7xl border-t border-white/10 pt-6 text-center text-xs text-zinc-500">
        (c) 2026 Crazy Framers. All rights reserved.
      </p>
    </footer>
  )
}

function FooterColumn({ title, children }) {
  return (
    <div>
      <h3 className="mb-4 font-display text-lg font-black uppercase text-brand-red">{title}</h3>
      <div className="grid gap-3">{children}</div>
    </div>
  )
}
