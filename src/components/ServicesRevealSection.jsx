import { useEffect, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'

import { services } from '../data/siteContent'

export function ServicesRevealSection() {
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef(null)
  const { pathname } = useLocation()

  useEffect(() => {
    setIsVisible(false) // Reset animation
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
      { threshold: 0.3 },
    )

    const timeoutId = setTimeout(() => {
      if (node) observer.observe(node)
    }, 600)

    return () => {
      clearTimeout(timeoutId)
      observer.disconnect()
    }
  }, [pathname])

  return (
    <section ref={sectionRef} className="bg-zinc-950 bg-texture px-4 py-20 text-white sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div
          className={`mx-auto max-w-3xl text-center transition-all duration-1000 ease-out ${
            isVisible ? 'translate-x-0 opacity-100' : '-translate-x-16 opacity-0'
          }`}
        >
          
          <h2 className="mt-3 font-display text-4xl text-white uppercase leading-none sm:text-[2.8rem]">
            Our services
          </h2>
        </div>

        

        <div className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-5">
          {services.map(({ title, Icon }, index) => (
            <div
              className={`transition-all duration-1000 ease-out ${
                isVisible ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'
              }`}
              key={title}
              style={{ transitionDelay: `${(index + 1) * 150}ms` }}
            >
              <Link
                to={`/servicios#${title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')}`}
                className="group flex min-h-[220px] cursor-pointer flex-col items-center justify-center border-t-4 border-zinc-800 bg-zinc-900 px-4 py-8 text-center transition-all duration-300 ease-out hover:-translate-y-2 hover:border-brand-red hover:bg-zinc-800/80"
                title={`Go to ${title} details`}
              >
                <div className="mb-4 transition-transform duration-300 ease-out group-hover:scale-110">
                  <Icon className="h-12 w-12 text-brand-red opacity-90 transition-opacity duration-300 group-hover:opacity-100" strokeWidth={1.5} />
                </div>
                <h3 className="font-display text-xl font-black uppercase leading-tight text-zinc-300 transition-colors duration-300 group-hover:text-white">
                  {title}
                </h3>
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
