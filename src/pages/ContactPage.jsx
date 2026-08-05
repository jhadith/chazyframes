import { Mail, MapPin, Phone } from 'lucide-react'

import { CtaBand } from '../components/CtaBand'
import { Button } from '../components/Button'
import { company, contactItems } from '../data/siteContent'

export function ContactPage() {
  return (
    <>
      <section className="bg-zinc-100 px-4 py-16 text-zinc-950 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-start">
            <div>
              <p className="text-sm font-black uppercase tracking-[0.22em] text-brand-red">Contact us</p>
              <h1 className="mt-3 font-display text-4xl font-black uppercase leading-none sm:text-5xl">
                Let&apos;s build something strong together.
              </h1>
              <p className="mt-5 max-w-2xl text-base leading-7 text-zinc-600">
                Estamos listos para ayudarte con tu proyecto residencial o comercial. Solicita una cotización o contáctanos para hablar sobre tus planes.
              </p>

              <div className="mt-8 flex flex-wrap gap-4">
                <Button href={`tel:${company.phone.replace(/\D/g, '')}`} Icon={Phone}>
                  Call now
                </Button>
                <Button href={`mailto:${company.email}`} Icon={Mail} variant="dark">
                  Email us
                </Button>
              </div>
            </div>

            <div className="rounded-2xl border border-zinc-300 bg-white p-8 shadow-sm">
              <h2 className="font-display text-2xl font-black uppercase text-zinc-950">Visit or reach out</h2>
              <div className="mt-6 space-y-4">
                {contactItems.map(({ label, href, Icon }) => (
                  <a
                    className="flex items-start gap-3 text-sm leading-6 text-zinc-600 transition hover:text-brand-red"
                    href={href}
                    key={label}
                  >
                    <Icon className="mt-1 h-4 w-4 shrink-0 text-brand-red" />
                    <span>{label}</span>
                  </a>
                ))}
              </div>
              <div className="mt-8 rounded-xl border border-brand-red/20 bg-brand-red/10 p-4 text-sm text-zinc-700">
                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand-red" />
                  <span>
                    Serving Houston, Katy, Cypress, Spring and surrounding areas with dependable framing crews.
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  )
}
