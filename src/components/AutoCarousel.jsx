import { useEffect, useMemo, useState } from 'react'

import { images } from '../assets/images'

const localImages = [
  '/src/assets/casa.jpeg',
  '/src/assets/casareconstruccion.jpeg',
  '/src/assets/construccion.jpeg',
  '/src/assets/formato.jpeg',
  '/src/assets/hero.png',
  images.hero,
  ...images.projects,
]

const visibleCount = 5

export function AutoCarousel() {
  const slides = useMemo(() => [...localImages, ...localImages], [])
  const [activeIndex, setActiveIndex] = useState(0)

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % localImages.length)
    }, 4000)

    return () => window.clearInterval(timer)
  }, [])

  const trackStyle = {
    transform: `translateX(-${activeIndex * (100 / visibleCount)}%)`,
  }

  return (
    <div className="relative mt-10 overflow-hidden bg-zinc-950">
      <div className="flex transition-transform duration-[1200ms] ease-in-out" style={trackStyle}>
        {slides.map((src, index) => (
          <div className="w-full shrink-0 sm:w-1/2 lg:w-1/5" key={`${src}-${index}`}>
            <img
              className="h-[280px] w-full object-cover sm:h-[320px] lg:h-[380px]"
              src={src}
              alt={`Project showcase ${index + 1}`}
            />
          </div>
        ))}
      </div>

      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-zinc-950/80 to-transparent px-6 py-6 text-white">
        <p className="text-sm font-black uppercase tracking-[0.22em] text-brand-red">Project gallery</p>
      
      </div>
    </div>
  )
}
