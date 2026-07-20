import { Phone } from 'lucide-react'

import { company } from '../data/siteContent'
import { images } from '../assets/images'

export function CtaBand() {
  return (
    <section className="relative isolate overflow-hidden bg-zinc-950 px-4 py-10 text-white sm:px-6 lg:px-8">
      <img className="absolute inset-0 h-full w-full object-cover opacity-24" src={images.cta} alt="" />
      <div className="absolute inset-0 bg-zinc-950/78" />
      <div className="relative mx-auto grid max-w-7xl gap-8 md:grid-cols-[1.1fr_0.9fr] md:items-center">
        <h2 className="font-display text-4xl font-black uppercase leading-none sm:text-5xl">
          Ready to frame
          <span className="block text-brand-red">your dream?</span>
        </h2>
        <a
          className="flex items-center gap-5 border-l-4 border-brand-red bg-white/5 p-5 transition hover:bg-white/10"
          href={`tel:${company.phone.replace(/\D/g, '')}`}
        >
          <span className="grid h-14 w-14 shrink-0 place-items-center bg-brand-red text-white">
            <Phone className="h-7 w-7" />
          </span>
          <span>
            <span className="block text-sm font-black uppercase tracking-wide text-zinc-200">
              Call us now for a free estimate
            </span>
            <span className="mt-1 block font-display text-3xl font-black text-brand-red sm:text-4xl">
              {company.phone}
            </span>
          </span>
        </a>
      </div>
    </section>
  )
}
