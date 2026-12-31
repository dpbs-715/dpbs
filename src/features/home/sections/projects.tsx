import SectionHeading from '@/shared/ui/section-heading'
import type { ProjectItem } from '../types'

type ProjectsSectionProps = {
  projects: ProjectItem[]
  title: string
}

function ExternalArrow() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 16 16"
      className="h-3.5 w-3.5 shrink-0 text-white/30 transition duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#f0c979]/80"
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
  )
}

export default function ProjectsSection({
  projects,
  title,
}: ProjectsSectionProps) {
  return (
    <section className="py-12">
      <SectionHeading index="02" title={title} />

      <div className="mt-8 space-y-9">
        {projects.map((project) => (
          <article key={project.title}>
            <h3 className="text-base font-medium text-white">
              {project.href ? (
                <a
                  href={project.href}
                  target="_blank"
                  rel="noreferrer"
                  className="group inline-flex items-center gap-1.5 transition hover:text-white"
                >
                  <span className="underline decoration-transparent underline-offset-4 transition group-hover:decoration-[#f0c979]/70">
                    {project.title}
                  </span>
                  <ExternalArrow />
                </a>
              ) : (
                project.title
              )}
            </h3>

            <p className="mt-2.5 text-sm leading-7 text-white/70 [text-wrap:pretty]">
              {project.description}
            </p>
          </article>
        ))}
      </div>
    </section>
  )
}
