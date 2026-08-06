import { useEffect, useRef, useState } from 'react'
import { useLocation } from 'react-router-dom'

import { services } from '../data/siteContent'

const images = [
  '/src/assets/newcontruction.webp',
  '/src/assets/remodels.webp',
  '/src/assets/roofframing.webp',
  '/src/assets/porche.webp',
  '/src/assets/repairs.webp',
]

export function ServiceShowcase() {
  const [visibleItems, setVisibleItems] = useState([])
  const itemRefs = useRef([])
  const { pathname } = useLocation()

  useEffect(() => {
    setVisibleItems([]) // SPA reset
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = Number(entry.target.dataset.index)
            setVisibleItems((prev) => (prev.includes(index) ? prev : [...prev, index]))
          }
        })
      },
      { threshold: 0.2 },
    )

    itemRefs.current.forEach((node) => {
      if (node) observer.observe(node)
    })

    return () => observer.disconnect()
  }, [pathname])

  return (
    <div className="mt-12 space-y-8">
      {services.map(({ title, description }, index) => {
        const isVisible = visibleItems.includes(index)
        const imageSrc = images[index % images.length]

        return (
          <article
            id={title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')}
            key={title}
            data-index={index}
            ref={(node) => {
              itemRefs.current[index] = node
            }}
            className="scroll-mt-32 overflow-hidden border border-zinc-800 bg-zinc-900"
          >
            <div className="grid items-center gap-0 lg:grid-cols-[0.6fr_0.4fr]">
              <div
                className={`transition-all duration-1000 ease-out ${
                  isVisible ? 'translate-x-0 opacity-100' : '-translate-x-10 opacity-0'
                }`}
              >
                <img className="h-full w-full object-cover" src={imageSrc} alt={title} />
              </div>

              <div
                className={`px-6 py-8 sm:px-8 lg:px-10 ${
                  isVisible ? 'translate-x-0 opacity-100' : 'translate-x-10 opacity-0'
                } transition-all duration-1000 ease-out`}
              >
                <p className="text-sm font-black uppercase tracking-[0.22em] text-brand-red">Service</p>
                <h3 className="mt-3 font-display text-2xl font-black uppercase leading-tight text-white sm:text-3xl">
                  {title}
                </h3>
                <p className="mt-4 text-base leading-7 text-zinc-300">{description}</p>
              </div>
            </div>
          </article>
        )
      })}
    </div>
  )
}
