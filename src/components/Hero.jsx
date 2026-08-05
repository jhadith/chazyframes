import { Hammer, Phone } from 'lucide-react'

import { company, hero } from '../data/siteContent'
import { Button } from './Button'

export function Hero() {
  return (
    <section
      id="inicio"
      className="relative isolate min-h-[calc(100svh-73px)] overflow-hidden bg-zinc-950 text-white"
    >
      <img
        className="absolute inset-0 h-full w-full object-cover object-center opacity-70"
        src={hero.image}
        alt="Wood framing structure under construction"
      />
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(9,9,11,0.88)_0%,rgba(9,9,11,0.56)_44%,rgba(9,9,11,0.92)_100%)] lg:bg-[linear-gradient(90deg,rgba(9,9,11,0.94)_0%,rgba(9,9,11,0.72)_43%,rgba(9,9,11,0.28)_100%)]" />

      <div className="relative mx-auto flex min-h-[calc(100svh-73px)] max-w-7xl items-center px-4 py-16 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="mb-4 text-sm font-black uppercase tracking-[0.22em] text-brand-red">
            {hero.eyebrow}
          </p>
          <h1 className="text-balance font-display text-5xl font-black uppercase leading-[0.92] sm:text-6xl lg:text-8xl">
            Strong frames 
            <span className="mt-2 block text-brand-red">Solid futures</span>
          </h1>
          <div className="mt-6 h-1 w-32 bg-brand-red" />
          <p className="mt-6 max-w-xl text-pretty text-base leading-7 text-zinc-100 sm:text-lg">
            {hero.description}
          </p>
          <div className="mt-8 flex flex-wrap gap-2 sm:gap-3">
            <Button href="/contacto" Icon={Hammer}>
              Request a quote
            </Button>
            <Button href={`tel:${company.phone.replace(/\D/g, '')}`} Icon={Phone} variant="secondary">
              Call now
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
