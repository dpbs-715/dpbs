'use client'

import { useState } from 'react'
import HandAnnotation from '@/shared/ui/hand-annotation'
import SectionHeading from '@/shared/ui/section-heading'
import type { ProjectItem } from '../types'

type ProjectsSectionProps = {
  projects: ProjectItem[]
  title: string
}

function ProjectTitleLink({ project }: { project: ProjectItem }) {
  const [hovered, setHovered] = useState(false)

  if (!project.href) {
    return (
      <h3 className="font-hand text-[19px] font-normal text-white">
        {project.title}
      </h3>
    )
  }

  return (
    <h3 className="font-hand text-[19px] font-normal text-white">
      <a
        href={project.href}
        target="_blank"
        rel="noreferrer"
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        onFocus={() => setHovered(true)}
        onBlur={() => setHovered(false)}
        className="group inline-flex items-center gap-1.5 transition hover:text-white"
      >
        <HandAnnotation
          type="underline"
          tone="gold"
          trigger="hover"
          active={hovered}
          strokeWidth={1.25}
          padding={2}
          multiline={false}
        >
          {project.title}
        </HandAnnotation>
        <svg
          aria-hidden="true"
          viewBox="0 0 16 16"
          className="h-3.5 w-3.5 text-white/30 transition duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#f0c979]/75"
          fill="none"
        >
          <path
            d="M4.5 11.5L11.5 4.5M6 4.5H11.5V10"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </a>
    </h3>
  )
}

export default function ProjectsSection({
  projects,
  title,
}: ProjectsSectionProps) {
  return (
    <section className="relative py-12">
      <SectionHeading index="02" title={title} />

      <div className="mt-8 space-y-10">
        {projects.map((project) => (
          <article key={project.title} className="group">
            <ProjectTitleLink project={project} />

            <p className="resume-prose mt-3 text-sm leading-7 text-white/65">
              {project.description}
            </p>
          </article>
        ))}
      </div>
    </section>
  )
}
