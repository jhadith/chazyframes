import { useEffect, useRef, useState } from 'react'

import { services } from '../data/siteContent'

export function ServicesRevealSection() {
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef(null)

  useEffect(() => {
    const node = sectionRef.current

    if (!node) {
      return undefined
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.2 },
    )

    observer.observe(node)

    return () => observer.disconnect()
  }, [])

  return (
    <section ref={sectionRef} className="bg-zinc-100 px-4 py-20 text-zinc-950 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div
          className={`mx-auto max-w-3xl text-center transition-all duration-1000 ease-out ${
            isVisible ? 'translate-x-0 opacity-100' : '-translate-x-16 opacity-0'
          }`}
        >
          
          <h2 className="mt-3 font-display text-4xl font-white uppercase leading-none sm:text-[2.8rem]">
            Our services
          </h2>
        </div>

        

        <div className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-5">
          {services.map(({ title, Icon }, index) => (
            <div
              className={`group relative min-h-[240px] overflow-hidden rounded-[2rem] bg-zinc-200/70 shadow-sm transition-all duration-[1400ms] ease-out ${
                isVisible ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'
              }`}
              key={title}
              style={{ transitionDelay: `${(index + 1) * 220}ms` }}
              title={title}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-white/60 via-transparent to-zinc-100/60" />
              <div className="relative flex h-full flex-col items-center justify-center px-4 py-6 text-center">
                <div className="grid h-24 w-24 place-items-center rounded-full border border-zinc-300/80 bg-white/80 shadow-sm">
                  <Icon className="h-10 w-10 text-brand-red" strokeWidth={1.8} />
                </div>
                <h3 className="mt-5 font-display text-xl font-black uppercase leading-tight text-zinc-950">
                  {title}
                </h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
