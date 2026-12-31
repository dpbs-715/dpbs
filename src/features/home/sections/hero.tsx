import type { ContactItem } from '../types'

type HeroSectionProps = {
  contacts: ContactItem[]
  intro: {
    label: string
    name: string
    title: string
    description: string
  }
}

export default function HeroSection({ contacts, intro }: HeroSectionProps) {
  return (
    <section className="mb-16">
      <div className="font-detail text-[11px] uppercase text-[#f0c979]/70">
        {intro.label}
      </div>

      <h1 className="font-display mt-6 text-6xl font-normal leading-none text-white sm:text-7xl">
        {intro.name}
      </h1>

      <p className="mt-5 text-[15px] font-medium text-white/85">
        {intro.title}
      </p>

      <p className="mt-6 max-w-xl text-base leading-8 text-white/70 [text-wrap:pretty]">
        {intro.description}
      </p>

      <div className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-white/60">
        {contacts.map((item) => {
          const key = `${item.label}-${item.value}`

          if (item.href) {
            const isExternal = item.href.startsWith('http')
            return (
              <a
                key={key}
                href={item.href}
                target={isExternal ? '_blank' : undefined}
                rel={isExternal ? 'noreferrer' : undefined}
                className="group transition hover:text-white"
              >
                <span className="text-white/35">{item.label}</span>
                <span className="ml-2 underline decoration-white/20 underline-offset-4 transition group-hover:decoration-[#f0c979]/70">
                  {item.value}
                </span>
              </a>
            )
          }

          return (
            <span key={key}>
              <span className="text-white/35">{item.label}</span>
              <span className="ml-2">{item.value}</span>
            </span>
          )
        })}
      </div>
    </section>
  )
}
