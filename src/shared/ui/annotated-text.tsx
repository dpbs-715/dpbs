'use client'

import { Fragment } from 'react'
import HandAnnotation, {
  type AnnotationKind,
  type AnnotationTone,
} from './hand-annotation'

export type InlineHighlight = {
  phrase: string
  type: AnnotationKind
  tone: AnnotationTone
  multiline?: boolean
  padding?: number | [number, number]
}

type AnnotatedTextProps = {
  text: string
  highlights?: InlineHighlight[]
  trigger?: 'immediate' | 'in-view'
  baseDelay?: number
  staggerMs?: number
}

type Segment =
  | { kind: 'plain'; text: string }
  | { kind: 'annotated'; text: string; highlight: InlineHighlight; order: number }

function splitTextWithHighlights(
  text: string,
  highlights: InlineHighlight[],
): Segment[] {
  if (!highlights.length) {
    return [{ kind: 'plain', text }]
  }

  const matches: Array<{
    start: number
    end: number
    highlight: InlineHighlight
  }> = []

  for (const highlight of highlights) {
    if (!highlight.phrase) continue
    const start = text.indexOf(highlight.phrase)
    if (start === -1) continue
    const end = start + highlight.phrase.length
    const overlaps = matches.some(
      (existing) => start < existing.end && end > existing.start,
    )
    if (!overlaps) {
      matches.push({ start, end, highlight })
    }
  }

  matches.sort((a, b) => a.start - b.start)

  const segments: Segment[] = []
  let cursor = 0

  matches.forEach((match, index) => {
    if (match.start > cursor) {
      segments.push({ kind: 'plain', text: text.slice(cursor, match.start) })
    }
    segments.push({
      kind: 'annotated',
      text: text.slice(match.start, match.end),
      highlight: match.highlight,
      order: index,
    })
    cursor = match.end
  })

  if (cursor < text.length) {
    segments.push({ kind: 'plain', text: text.slice(cursor) })
  }

  return segments
}

export default function AnnotatedText({
  text,
  highlights,
  trigger = 'in-view',
  baseDelay = 120,
  staggerMs = 260,
}: AnnotatedTextProps) {
  const segments = splitTextWithHighlights(text, highlights ?? [])

  return (
    <>
      {segments.map((segment, index) => {
        if (segment.kind === 'plain') {
          return <Fragment key={`plain-${index}`}>{segment.text}</Fragment>
        }

        const { highlight, order } = segment
        return (
          <HandAnnotation
            key={`ann-${index}-${highlight.phrase}`}
            type={highlight.type}
            tone={highlight.tone}
            trigger={trigger}
            delay={baseDelay + order * staggerMs}
            multiline={highlight.multiline}
            padding={highlight.padding}
            className={
              highlight.type === 'circle'
                ? 'px-0.5 text-white/90'
                : 'text-white/90'
            }
          >
            {segment.text}
          </HandAnnotation>
        )
      })}
    </>
  )
}
