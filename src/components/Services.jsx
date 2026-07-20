import { services } from '../data/siteContent'
import { SectionHeading } from './SectionHeading'

export function Services() {
  return (
    <section id="servicios" className="bg-zinc-950 bg-texture px-4 py-16 text-white sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionHeading eyebrow="Our services" title="Framing solutions for every project" />
        <div className="mt-10 grid gap-px overflow-hidden border border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-5">
          {services.map(({ title, description, Icon }) => (
            <article className="bg-zinc-950/95 p-6 text-center" key={title}>
              <Icon className="mx-auto h-12 w-12 text-brand-red" strokeWidth={1.8} />
              <h3 className="mt-5 font-display text-xl font-black uppercase leading-tight text-white">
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
