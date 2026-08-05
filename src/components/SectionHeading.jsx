export function SectionHeading({ eyebrow, title, align = 'center', titleClassName = '', eyebrowClassName = '' }) {
  const isCenter = align === 'center'

  return (
    <div className={isCenter ? 'mx-auto max-w-3xl text-center' : 'max-w-2xl'}>
      <p className={`text-sm font-black uppercase tracking-[0.18em] text-brand-red ${eyebrowClassName}`}>{eyebrow}</p>
      <h2 className={`mt-2 text-balance font-display text-5xl font-black uppercase leading-none text-zinc-950 sm:text-7xl ${titleClassName}`}>
        {title}
      </h2>
    </div>
  )
}
