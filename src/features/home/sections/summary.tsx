'use client'

import AnnotatedText, { type InlineHighlight } from '@/shared/ui/annotated-text'
import SectionHeading from '@/shared/ui/section-heading'

type SummarySectionProps = {
  summary: string
  highlights: InlineHighlight[]
  title: string
}

export default function SummarySection({
  summary,
  highlights,
  title,
}: SummarySectionProps) {
  return (
    <section className="relative py-12">
      <SectionHeading index="03" title={title} />

      <p className="resume-prose mt-6 text-sm leading-8 text-white/65">
        <AnnotatedText
          text={summary}
          highlights={highlights}
          trigger="in-view"
          baseDelay={180}
        />
      </p>
    </section>
  )
}
