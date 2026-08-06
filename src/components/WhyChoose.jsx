import { useEffect, useRef, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { benefits } from '../data/siteContent'
import { SectionHeading } from './SectionHeading'

export function WhyChoose() {
  const [visibleItems, setVisibleItems] = useState([])
  const itemRefs = useRef([])
  const { pathname } = useLocation()

  useEffect(() => {
    setVisibleItems([]) // Reset items on route change
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = Number(entry.target.dataset.index)
            setVisibleItems((prev) => (prev.includes(index) ? prev : [...prev, index]))
          }
        })
      },
      { threshold: 0.1 }
    )

    itemRefs.current.forEach((node) => {
      if (node) observer.observe(node)
    })

    return () => observer.disconnect()
  }, [pathname])
  return (
    <section id="nosotros" className="bg-zinc-950 bg-texture px-4 py-16 text-white sm:px-6 lg:px-8">
      <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.95fr_1.55fr] lg:items-center">
        <div>
          <SectionHeading
            eyebrow="Why choose"
            title="Crazy Framers?"
            align="left"
            titleClassName="text-white"
            eyebrowClassName="text-brand-red"
          />
          <p className="mt-5 max-w-xl text-base leading-7 text-zinc-200">
            We are committed to delivering top-quality framing with unmatched workmanship, on-time completion, and honest pricing. Your project is our priority.
          </p>
        </div>

        <div className="grid gap-px overflow-hidden border border-zinc-800 bg-zinc-800 sm:grid-cols-2 xl:grid-cols-5">
          {benefits.map(({ title, description, Icon }, index) => {
            const isVisible = visibleItems.includes(index)
            return (
              <div
                key={title}
                data-index={index}
                ref={(node) => {
                  itemRefs.current[index] = node
                }}
                className={`bg-zinc-900 transition-all duration-700 ease-out ${
                  isVisible ? 'translate-y-0 opacity-100' : 'translate-y-12 opacity-0'
                }`}
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <article className="group h-full cursor-default p-5 transition-all duration-300 ease-out hover:-translate-y-1 hover:bg-zinc-800/80 hover:shadow-[0_-4px_0_0_#d71920_inset]">
                  <div className="transition-transform duration-300 ease-out group-hover:scale-110">
                    <Icon className="h-10 w-10 text-brand-red" strokeWidth={1.9} />
                  </div>
                  <h3 className="mt-4 font-display text-lg font-black uppercase leading-tight text-zinc-300 transition-colors duration-300 group-hover:text-white">
                    {title}
                  </h3>
                  <p className="mt-3 text-sm leading-6 text-zinc-400 transition-colors duration-300 group-hover:text-zinc-300">
                    {description}
                  </p>
                </article>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
