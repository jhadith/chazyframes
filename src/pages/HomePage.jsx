import { AutoCarousel } from '../components/AutoCarousel'
import { CtaBand } from '../components/CtaBand'
import { Hero } from '../components/Hero'
import { ServicesRevealSection } from '../components/ServicesRevealSection'

export function HomePage() {
  return (
    <>
      <Hero />
      <ServicesRevealSection />
      <section className="bg-zinc-100 px-0 py-16 text-zinc-950 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-sm font-black uppercase tracking-[0.22em] text-brand-red">Built with purpose</p>
            <h2 className="mt-3 font-display text-3xl font-black uppercase leading-none sm:text-4xl">
              Choose the right path for your next project.
            </h2>
            
          </div>

          <AutoCarousel />
        </div>
      </section>
      <CtaBand />
    </>
  )
}
