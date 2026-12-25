'use client'

import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  useSyncExternalStore,
  type ReactNode,
} from 'react'

type AnnotationEnvironmentValue = {
  fontsReady: boolean
  reducedMotion: boolean
  forceShowAll: boolean
  layoutVersion: string
  replayKey: number
}

const AnnotationEnvironmentContext =
  createContext<AnnotationEnvironmentValue>({
    fontsReady: false,
    reducedMotion: false,
    forceShowAll: false,
    layoutVersion: 'default:0',
    replayKey: 0,
  })

function subscribeReducedMotion(callback: () => void) {
  if (typeof window === 'undefined' || !window.matchMedia) {
    return () => {}
  }
  const query = window.matchMedia('(prefers-reduced-motion: reduce)')
  query.addEventListener('change', callback)
  return () => query.removeEventListener('change', callback)
}

function getReducedMotionSnapshot() {
  if (typeof window === 'undefined' || !window.matchMedia) {
    return false
  }
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

function getReducedMotionServerSnapshot() {
  return false
}

type AnnotationProviderProps = {
  layoutKey: string
  replayKey?: number
  children: ReactNode
}

export function AnnotationProvider({
  layoutKey,
  replayKey = 0,
  children,
}: AnnotationProviderProps) {
  const [fontsReady, setFontsReady] = useState(false)
  const [forceShowAll, setForceShowAll] = useState(false)
  const [resizeTick, setResizeTick] = useState(0)

  const reducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    getReducedMotionServerSnapshot,
  )

  useEffect(() => {
    let active = true
    const markReady = () => {
      if (active) setFontsReady(true)
    }

    const fallbackTimer = window.setTimeout(markReady, 1600)

    if (typeof document !== 'undefined' && 'fonts' in document) {
      Promise.allSettled([
        document.fonts.ready,
        document.fonts.load('400 16px "Excalifont"'),
        document.fonts.load('400 16px "Xiaolai SC Local"', '简历技能项目总结'),
      ]).then(() => {
        window.clearTimeout(fallbackTimer)
        window.requestAnimationFrame(markReady)
      })
    } else {
      window.clearTimeout(fallbackTimer)
      window.requestAnimationFrame(markReady)
    }

    return () => {
      active = false
      window.clearTimeout(fallbackTimer)
    }
  }, [])

  useEffect(() => {
    let resizeTimer: number | undefined
    let lastWidth =
      typeof document !== 'undefined'
        ? Math.round(document.documentElement.clientWidth)
        : 0

    const scheduleResizeTick = () => {
      window.clearTimeout(resizeTimer)
      resizeTimer = window.setTimeout(() => {
        setResizeTick((tick) => tick + 1)
      }, 220)
    }

    const handleResize = () => {
      scheduleResizeTick()
    }

    const handleBeforePrint = () => {
      setForceShowAll(true)
    }

    let observer: ResizeObserver | undefined
    if (
      typeof ResizeObserver !== 'undefined' &&
      typeof document !== 'undefined'
    ) {
      observer = new ResizeObserver((entries) => {
        const nextWidth = Math.round(
          entries[0]?.contentRect.width ??
            document.documentElement.clientWidth,
        )
        if (nextWidth !== lastWidth) {
          lastWidth = nextWidth
          scheduleResizeTick()
        }
      })
      observer.observe(document.documentElement)
    }

    window.addEventListener('resize', handleResize, { passive: true })
    window.addEventListener('beforeprint', handleBeforePrint)

    return () => {
      window.clearTimeout(resizeTimer)
      observer?.disconnect()
      window.removeEventListener('resize', handleResize)
      window.removeEventListener('beforeprint', handleBeforePrint)
    }
  }, [])

  const value = useMemo<AnnotationEnvironmentValue>(
    () => ({
      fontsReady,
      reducedMotion,
      forceShowAll,
      layoutVersion: `${layoutKey}:${resizeTick}`,
      replayKey,
    }),
    [fontsReady, reducedMotion, forceShowAll, layoutKey, resizeTick, replayKey],
  )

  return (
    <AnnotationEnvironmentContext.Provider value={value}>
      {children}
    </AnnotationEnvironmentContext.Provider>
  )
}

export function useAnnotationEnvironment() {
  return useContext(AnnotationEnvironmentContext)
}
