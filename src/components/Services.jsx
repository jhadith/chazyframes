import { SectionHeading } from './SectionHeading'
import { ServiceShowcase } from './ServiceShowcase'

export function Services() {
  return (
    <section id="servicios" className="bg-zinc-950 bg-texture px-4 py-16 text-white sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionHeading title="Our services" titleClassName="text-white sm:text-7xl" />
        <ServiceShowcase />
      </div>
    </section>
  )
}
