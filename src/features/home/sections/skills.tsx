import { Fragment } from 'react'
import SectionHeading from '@/shared/ui/section-heading'
import type { SkillGroup } from '../types'

type SkillsSectionProps = {
  groups: SkillGroup[]
  title: string
}

export default function SkillsSection({ groups, title }: SkillsSectionProps) {
  return (
    <section className="py-12">
      <SectionHeading index="01" title={title} />

      <dl className="mt-7 space-y-4">
        {groups.map((group) => (
          <div
            key={group.category}
            className="grid gap-1 sm:grid-cols-[124px_1fr] sm:items-baseline sm:gap-6"
          >
            <dt className="text-xs tracking-[0.04em] text-white/40">
              {group.category}
            </dt>
            <dd className="text-sm leading-7 text-white/80">
              {group.items.map((skill, index) => (
                <Fragment key={skill}>
                  <span className="whitespace-nowrap">{skill}</span>
                  {index < group.items.length - 1 ? (
                    <span
                      aria-hidden="true"
                      className="mx-2 select-none text-white/25"
                    >
                      ·
                    </span>
                  ) : null}
                </Fragment>
              ))}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  )
}
