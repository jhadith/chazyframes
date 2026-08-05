import { CtaBand } from '../components/CtaBand'
import { Button } from '../components/Button'
import { Hero } from '../components/Hero'

export function HomePage() {
  return (
    <>
      <Hero />
      <section className="bg-zinc-100 px-4 py-16 text-zinc-950 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-3xl">
            <p className="text-sm font-black uppercase tracking-[0.22em] text-brand-red">Built with purpose</p>
            <h2 className="mt-3 font-display text-3xl font-black uppercase leading-none sm:text-4xl">
              Choose the right path for your next project.
            </h2>
            <p className="mt-5 text-base leading-7 text-zinc-600">
              Explora nuestros servicios, revisa proyectos recientes, conoce más sobre nuestro equipo y ponte en contacto para una cotización.
            </p>
          </div>

          <div className="mt-8 flex flex-wrap gap-4">
            <Button href="/servicios" variant="dark">
              Explore services
            </Button>
            <Button href="/proyectos" variant="dark">
              See projects
            </Button>
            <Button href="/nosotros" variant="dark">
              Meet our team
            </Button>
            <Button href="/contacto" variant="dark">
              Get in touch
            </Button>
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  )
}
