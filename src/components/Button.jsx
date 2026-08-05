import { Phone } from 'lucide-react'

const variants = {
  primary: 'bg-brand-red text-white shadow-red hover:bg-red-700',
  secondary:
    'border border-white/35 bg-white/5 text-white backdrop-blur hover:border-brand-red hover:bg-brand-red/15',
  dark: 'bg-zinc-950 text-white hover:bg-brand-red',
}

export function Button({ children, href, Icon = Phone, variant = 'primary', className = '' }) {
  return (
    <a
      className={`inline-flex min-h-12 items-center justify-center gap-2 px-5 py-3 text-base font-black uppercase tracking-wide transition ${variants[variant]} ${className}`}
      href={href}
    >
      <Icon className="h-5 w-5 shrink-0" strokeWidth={2.5} />
      <span>{children}</span>
    </a>
  )
}
