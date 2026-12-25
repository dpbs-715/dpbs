'use client'

import { useEffect, useRef, useState, type ReactNode } from 'react'
import { annotate } from 'rough-notation'
import { useAnnotationEnvironment } from './annotation-context'

export type AnnotationTone = 'gold' | 'gold-wash' | 'amber' | 'mist'

export type AnnotationKind =
  | 'underline'
  | 'box'
  | 'circle'
  | 'highlight'
  | 'strike-through'
  | 'crossed-off'
  | 'bracket'

export type BracketSide = 'left' | 'right' | 'top' | 'bottom'

const TONE_COLORS: Record<AnnotationTone, string> = {
  gold: 'rgba(240, 201, 121, 0.42)',
  'gold-wash': 'rgba(240, 201, 121, 0.14)',
  amber: 'rgba(229, 173, 118, 0.42)',
  mist: 'rgba(255, 255, 255, 0.28)',
}

type RoughAnnotationHandle = ReturnType<typeof annotate>

export type HandAnnotationProps = {
  children: ReactNode
  type: AnnotationKind
  tone?: AnnotationTone
  trigger?: 'immediate' | 'in-view' | 'hover'
  active?: boolean
  delay?: number
  duration?: number
  strokeWidth?: number
  padding?: number | [number, number] | [number, number, number, number]
  iterations?: number
  multiline?: boolean
  brackets?: BracketSide | BracketSide[]
  as?: 'span' | 'div'
  className?: string
}

export default function HandAnnotation({
  children,
  type,
  tone = 'gold-wash',
  trigger = 'in-view',
  active,
  delay = 0,
  duration = 680,
  strokeWidth,
  padding,
  iterations = 2,
  multiline,
  brackets,
  as = 'span',
  className,
}: HandAnnotationProps) {
  const { fontsReady, reducedMotion, forceShowAll, layoutVersion, replayKey } =
    useAnnotationEnvironment()

  const elementRef = useRef<HTMLElement | null>(null)
  const annotationRef = useRef<RoughAnnotationHandle | null>(null)
  const hasPlayedOnceRef = useRef(false)
  const lastReplayKeyRef = useRef(replayKey)
  const isVisibleRef = useRef(false)
  const showTimerRef = useRef<number | undefined>(undefined)

  const [inView, setInView] = useState(false)
  const [hovered, setHovered] = useState(false)

  const isHoverControlled = trigger === 'hover'
  const isVisible = isHoverControlled
    ? Boolean(active ?? hovered)
    : forceShowAll || trigger === 'immediate' || inView

  const paddingKey = Array.isArray(padding)
    ? padding.join(',')
    : String(padding ?? '')
  const bracketsKey = Array.isArray(brackets)
    ? brackets.join(',')
    : String(brackets ?? '')

  const configRef = useRef({ padding, brackets })
  useEffect(() => {
    configRef.current = { padding, brackets }
  }, [padding, brackets])

  useEffect(() => {
    isVisibleRef.current = isVisible
  }, [isVisible])

  useEffect(() => {
    if (trigger !== 'in-view') return
    const node = elementRef.current
    if (!node || typeof IntersectionObserver === 'undefined') return

    const scrollRoot = node.closest('.droplets-scroll-content')
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setInView(true)
            observer.disconnect()
            break
          }
        }
      },
      {
        root: scrollRoot,
        rootMargin: '0px 0px -8% 0px',
        threshold: 0.2,
      },
    )

    observer.observe(node)
    return () => observer.disconnect()
  }, [trigger])

  useEffect(() => {
    const node = elementRef.current
    if (!node || !fontsReady) return

    let cancelled = false
    let rafId1 = 0
    let rafId2 = 0

    if (lastReplayKeyRef.current !== replayKey) {
      hasPlayedOnceRef.current = false
      lastReplayKeyRef.current = replayKey
    }

    const createInstance = () => {
      if (cancelled || !elementRef.current) return

      window.clearTimeout(showTimerRef.current)
      annotationRef.current?.remove()
      annotationRef.current = null

      const shouldAnimate =
        !reducedMotion &&
        !forceShowAll &&
        (isHoverControlled || !hasPlayedOnceRef.current)

      const defaultStrokeWidth =
        type === 'highlight' ? 1 : type === 'bracket' ? 1.3 : 1.25
      const defaultPadding =
        type === 'highlight'
          ? ([1, 4] as [number, number])
          : type === 'circle'
            ? ([3, 8] as [number, number])
            : type === 'bracket'
              ? ([6, 16] as [number, number])
              : 2

      const instance = annotate(elementRef.current, {
        type,
        color: TONE_COLORS[tone],
        animate: shouldAnimate,
        animationDuration: isHoverControlled ? 300 : duration,
        strokeWidth: strokeWidth ?? defaultStrokeWidth,
        padding: configRef.current.padding ?? defaultPadding,
        iterations,
        multiline: multiline ?? (type === 'highlight' || type === 'underline'),
        brackets: configRef.current.brackets,
      })

      annotationRef.current = instance

      if (isVisibleRef.current) {
        const waitMs = shouldAnimate && !isHoverControlled ? delay : 0
        if (waitMs > 0) {
          showTimerRef.current = window.setTimeout(() => {
            if (!cancelled && annotationRef.current === instance) {
              instance.show()
              hasPlayedOnceRef.current = true
            }
          }, waitMs)
        } else {
          instance.show()
          if (!isHoverControlled) {
            hasPlayedOnceRef.current = true
          }
        }
      }
    }

    const waitForFonts =
      typeof document !== 'undefined' && 'fonts' in document
        ? document.fonts.ready
        : Promise.resolve()

    waitForFonts.then(() => {
      if (cancelled) return
      rafId1 = window.requestAnimationFrame(() => {
        if (cancelled) return
        rafId2 = window.requestAnimationFrame(createInstance)
      })
    })

    return () => {
      cancelled = true
      window.cancelAnimationFrame(rafId1)
      window.cancelAnimationFrame(rafId2)
      window.clearTimeout(showTimerRef.current)
      annotationRef.current?.remove()
      annotationRef.current = null
    }
  }, [
    fontsReady,
    layoutVersion,
    replayKey,
    reducedMotion,
    forceShowAll,
    isHoverControlled,
    type,
    tone,
    delay,
    duration,
    strokeWidth,
    paddingKey,
    iterations,
    multiline,
    bracketsKey,
  ])

  useEffect(() => {
    const instance = annotationRef.current
    if (!instance) return

    window.clearTimeout(showTimerRef.current)

    if (isVisible) {
      const waitMs =
        !reducedMotion &&
        !forceShowAll &&
        !isHoverControlled &&
        !hasPlayedOnceRef.current
          ? delay
          : 0

      if (waitMs > 0) {
        showTimerRef.current = window.setTimeout(() => {
          instance.show()
          hasPlayedOnceRef.current = true
        }, waitMs)
      } else {
        instance.show()
        if (!isHoverControlled) {
          hasPlayedOnceRef.current = true
        }
      }
    } else if (isHoverControlled) {
      instance.hide()
    }
  }, [isVisible, isHoverControlled, reducedMotion, forceShowAll, delay])

  const hoverHandlers =
    isHoverControlled && active === undefined
      ? {
          onMouseEnter: () => setHovered(true),
          onMouseLeave: () => setHovered(false),
          onFocus: () => setHovered(true),
          onBlur: () => setHovered(false),
        }
      : undefined

  if (as === 'div') {
    return (
      <div
        ref={(node) => {
          elementRef.current = node
        }}
        className={className}
        {...hoverHandlers}
      >
        {children}
      </div>
    )
  }

  return (
    <span
      ref={(node) => {
        elementRef.current = node
      }}
      className={className}
      {...hoverHandlers}
    >
      {children}
    </span>
  )
}
