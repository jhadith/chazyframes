import { useEffect, useRef, useState } from 'react'
import { useLocation } from 'react-router-dom'

export function SectionHeading({ eyebrow, title, align = 'center', titleClassName = '', eyebrowClassName = '' }) {
  const isCenter = align === 'center'
  const [isVisible, setIsVisible] = useState(false)
  const ref = useRef(null)
  const { pathname } = useLocation()

  useEffect(() => {
    setIsVisible(false)
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.1 }
    )

    if (ref.current) observer.observe(ref.current)

    return () => observer.disconnect()
  }, [pathname])

  return (
    <div ref={ref} className={isCenter ? 'mx-auto max-w-3xl text-center' : 'max-w-2xl'}>
      <p 
        className={`text-sm font-black uppercase tracking-[0.18em] text-brand-red transition-all duration-700 ease-out ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'} ${eyebrowClassName}`}
      >
        {eyebrow}
      </p>
      <h2 
        className={`mt-2 text-balance font-display text-5xl font-black uppercase leading-none sm:text-7xl transition-all duration-700 delay-200 ease-out ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'} ${titleClassName}`}
      >
        {title}
      </h2>
    </div>
  )
}
