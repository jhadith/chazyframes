import { benefits } from '../data/siteContent'
import { Button } from './Button'
import { SectionHeading } from './SectionHeading'

export function WhyChoose() {
  return (
    <section id="nosotros" className="bg-zinc-900 px-4 py-16 text-white sm:px-6 lg:px-8">
      <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.95fr_1.55fr] lg:items-center">
        <div>
          <SectionHeading eyebrow="Why choose" title="Crazy Framers?" align="left" />
          <p className="mt-5 max-w-xl text-base leading-7 text-zinc-300">
            Nos comprometemos con framing de alta calidad, comunicacion honesta y ejecucion puntual.
            Tu proyecto merece una estructura fuerte desde el primer dia.
          </p>
          <Button href="#contacto" variant="secondary" className="mt-7">
            Learn more about us
          </Button>
        </div>

        <div className="grid gap-px overflow-hidden border border-white/10 bg-white/10 sm:grid-cols-2 xl:grid-cols-5">
          {benefits.map(({ title, description, Icon }) => (
            <article className="bg-zinc-900 p-5" key={title}>
              <Icon className="h-10 w-10 text-brand-red" strokeWidth={1.9} />
              <h3 className="mt-4 font-display text-lg font-black uppercase leading-tight text-white">
                {title}
              </h3>
              <p className="mt-3 text-sm leading-6 text-zinc-300">{description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
