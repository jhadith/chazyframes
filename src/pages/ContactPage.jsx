import { useEffect, useRef, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { Clock, Mail, MapPin, Phone } from 'lucide-react'

import { Button } from '../components/Button'
import { SectionHeading } from '../components/SectionHeading'
import { company, contactItems } from '../data/siteContent'

export function ContactPage() {
  const [isVisible, setIsVisible] = useState(false)
  const ref = useRef(null)
  const { pathname } = useLocation()

  useEffect(() => {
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
    <>
      <section ref={ref} className="bg-zinc-950 bg-texture px-4 py-16 text-white sm:px-6 lg:px-8 overflow-hidden">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-start">
            <div className={`transition-all duration-1000 ease-out ${isVisible ? 'translate-x-0 opacity-100' : '-translate-x-12 opacity-0'}`}>
              <SectionHeading 
                eyebrow="Contact us" 
                title="Let's build something strong together." 
                align="left"
                titleClassName="text-white text-4xl sm:text-5xl mt-3"
              />
              <p className="mt-5 max-w-2xl text-base leading-7 text-zinc-300">
                We are ready to help with your residential or commercial project. Request a quote or contact us to discuss your plans.
              </p>

              <div className="mt-8 flex flex-wrap gap-4">
                <Button href={`tel:${company.phone.replace(/\D/g, '')}`} Icon={Phone}>
                  Call now
                </Button>
                <Button href={`mailto:${company.email}`} Icon={Mail} variant="dark">
                  Email us
                </Button>
              </div>
            </div>

            <div className={`transition-all duration-1000 delay-200 ease-out ${isVisible ? 'translate-x-0 opacity-100' : 'translate-x-12 opacity-0'}`}>
              <div className="border border-zinc-800 bg-zinc-900 p-8 shadow-sm">
                <h2 className="font-display text-2xl font-black uppercase text-white">Visit or reach out</h2>
                <div className="mt-6 space-y-4">
                  {contactItems.map(({ label, href, Icon }) => (
                    <a
                      className="group flex items-center gap-4 text-sm leading-6 text-zinc-300 transition-all duration-300 hover:text-white"
                      href={href}
                      key={label}
                    >
                      <div className="grid h-10 w-10 shrink-0 place-items-center bg-zinc-950 border border-zinc-800 transition-colors duration-300 group-hover:bg-brand-red group-hover:border-brand-red">
                        <Icon className="h-4 w-4 text-brand-red transition-colors duration-300 group-hover:text-white" />
                      </div>
                      <span className="transition-transform duration-300 group-hover:translate-x-1">{label}</span>
                    </a>
                  ))}
                </div>
                <div className="mt-8 border border-brand-red/20 bg-brand-red/10 p-5 text-sm text-zinc-300">
                  <div className="flex items-start gap-3">
                    <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-brand-red" />
                    <span className="leading-relaxed">
                      Serving Houston, Katy, Cypress, Spring and surrounding areas with dependable framing crews.
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
