import { AutoCarousel } from '../components/AutoCarousel'
import { CtaBand } from '../components/CtaBand'
import { SectionHeading } from '../components/SectionHeading'
import { Hero } from '../components/Hero'
import { ServicesRevealSection } from '../components/ServicesRevealSection'

export function HomePage() {
  return (
    <>
      <Hero />
      <ServicesRevealSection />
      <section className="bg-zinc-950 bg-texture px-0 py-16 text-white sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading 
            eyebrow="Built with purpose" 
            title="Choose the right path for your next project." 
            titleClassName="text-white text-3xl sm:text-4xl mt-3"
          />

          <AutoCarousel />
        </div>
      </section>
      <CtaBand />
    </>
  )
}
