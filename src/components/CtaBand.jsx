import { useEffect, useRef, useState } from 'react'
import { Phone } from 'lucide-react'
import { useLocation } from 'react-router-dom'

import { company } from '../data/siteContent'
import { images } from '../assets/images'

export function CtaBand() {
  const [isVisible, setIsVisible] = useState(false)
  const ref = useRef(null)
  const { pathname } = useLocation()

  useEffect(() => {
    setIsVisible(false) // Reset animation on route change
    
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.2 }
    )
    const timeoutId = setTimeout(() => {
      if (ref.current) observer.observe(ref.current)
    }, 600)
    return () => {
      clearTimeout(timeoutId)
      observer.disconnect()
    }
  }, [pathname])

  return (
    <section ref={ref} className="relative isolate overflow-hidden bg-zinc-950 px-4 py-10 text-white sm:px-6 lg:px-8">
      <img className={`absolute inset-0 h-full w-full object-cover transition-all duration-[2000ms] ease-out ${isVisible ? 'scale-100 opacity-24' : 'scale-110 opacity-0'}`} src={images.cta} alt="" />
      <div className="absolute inset-0 bg-zinc-950/78" />
      <div className="relative mx-auto grid max-w-7xl gap-8 md:grid-cols-[1.1fr_0.9fr] md:items-center">
        <h2 className={`font-display text-4xl font-black uppercase leading-none sm:text-5xl transition-all duration-1000 ease-out ${isVisible ? 'translate-x-0 opacity-100' : '-translate-x-12 opacity-0'}`}>
          Ready to frame
          <span className="block text-brand-red">your dream?</span>
        </h2>
        <a
          className={`flex items-center gap-3 sm:gap-5 border-l-4 border-brand-red bg-white/5 p-3 sm:p-5 transition-all duration-1000 delay-200 ease-out hover:bg-white/10 ${isVisible ? 'translate-x-0 opacity-100' : 'translate-x-12 opacity-0'}`}
          href={`tel:${company.phone.replace(/\D/g, '')}`}
        >
          <span className="grid h-12 w-12 sm:h-14 sm:w-14 shrink-0 place-items-center bg-brand-red text-white">
            <Phone className="h-6 w-6 sm:h-7 sm:w-7" />
          </span>
          <span>
            <span className="block text-xs sm:text-sm font-black uppercase tracking-wide text-zinc-200">
              Call us now for a free estimate
            </span>
            <span className="mt-1 block font-display text-2xl sm:text-4xl font-black text-brand-red">
              {company.phone}
            </span>
          </span>
        </a>
      </div>
    </section>
  )
}
