'use client'

import { useState } from 'react'
import AnnotatedText, { type InlineHighlight } from '@/shared/ui/annotated-text'
import HandAnnotation from '@/shared/ui/hand-annotation'
import type { ContactItem } from '../types'

type HeroSectionProps = {
  contacts: ContactItem[]
  intro: {
    label: string
    name: string
    title: string
    description: string
    highlights: InlineHighlight[]
  }
}

function ContactLink({ item }: { item: ContactItem }) {
  const [hovered, setHovered] = useState(false)
  const isExternal = Boolean(item.href?.startsWith('http'))

  return (
    <a
      href={item.href}
      target={isExternal ? '_blank' : undefined}
      rel={isExternal ? 'noreferrer' : undefined}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocus={() => setHovered(true)}
      onBlur={() => setHovered(false)}
      className="transition hover:text-white"
    >
      <span className="text-white/35">{item.label}</span>
      <span className="ml-2">
        <HandAnnotation
          type="underline"
          tone="gold"
          trigger="hover"
          active={hovered}
          strokeWidth={1.2}
          padding={1}
          multiline={false}
        >
          {item.value}
        </HandAnnotation>
      </span>
    </a>
  )
}

export default function HeroSection({ contacts, intro }: HeroSectionProps) {
  return (
    <section className="relative mb-16">
      <div className="font-detail text-[11px] uppercase text-[#f0c979]/70">
        {intro.label}
      </div>

      <h1 className="font-hand mt-6 text-6xl font-normal leading-none text-white sm:text-7xl">
        <HandAnnotation
          type="underline"
          tone="gold"
          trigger="immediate"
          delay={140}
          duration={640}
          strokeWidth={1.6}
          padding={3}
          multiline={false}
        >
          {intro.name}
        </HandAnnotation>
      </h1>

      <p className="font-hand mt-5 text-[17px] font-normal text-white/90 sm:text-[18px]">
        {intro.title}
      </p>

      <p className="resume-prose mt-6 max-w-xl text-base leading-8 text-white/65">
        <AnnotatedText
          text={intro.description}
          highlights={intro.highlights}
          trigger="immediate"
          baseDelay={560}
        />
      </p>

      <div className="font-hand mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-white/60">
        {contacts.map((item) => {
          const key = `${item.label}-${item.value}`
          if (item.href) {
            return <ContactLink key={key} item={item} />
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
