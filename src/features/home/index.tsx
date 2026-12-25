'use client'

import { useEffect, useState } from 'react'
import Droplets from '@/components/canvasui/Droplets'
import { AnnotationProvider } from '@/shared/ui/annotation-context'
import Divider from '@/shared/ui/divider'
import HeroSection from './sections/hero'
import ProjectsSection from './sections/projects'
import SkillsSection from './sections/skills'
import SummarySection from './sections/summary'
import {
  defaultFontMode,
  defaultLanguage,
  fontModeOptions,
  homeCopy,
  icpNumber,
  languageOptions,
} from './model'
import type { FontMode, Language } from './types'

type HomePageProps = {
  initialLanguage?: Language
  showIcp?: boolean
}

export default function HomePage({
  initialLanguage = defaultLanguage,
  showIcp = false,
}: HomePageProps) {
  const [language, setLanguage] = useState<Language>(initialLanguage)
  const [fontMode, setFontMode] = useState<FontMode>(defaultFontMode)
  const [replayKey, setReplayKey] = useState(0)

  const copy = homeCopy[language]

  useEffect(() => {
    document.documentElement.lang = language === 'zh' ? 'zh-CN' : 'en'
  }, [language])

  return (
    <AnnotationProvider
      layoutKey={`${language}:${fontMode}`}
      replayKey={replayKey}
    >
      <Droplets
        className="resume-droplets bg-black"
        contentClassName="bg-cover bg-[position:42%_center] bg-no-repeat sm:bg-center"
        interactionDistortion={3}
        contentStyle={{
          backgroundImage:
            'linear-gradient(90deg, rgb(0 0 0 / 48%), rgb(0 0 0 / 68%) 50%, rgb(0 0 0 / 46%)), linear-gradient(180deg, rgb(0 0 0 / 12%), rgb(0 0 0 / 48%)), url("/resume-rain-background.jpg")',
        }}
        style={{
          height: '100dvh',
          overflow: 'hidden',
        }}
      >
        <main
          className={`relative mx-auto min-h-screen max-w-2xl px-6 py-20 ${
            fontMode === 'mixed' ? 'resume-mode-mixed' : 'resume-mode-hand'
          }`}
        >
          <div className="fixed right-4 top-4 z-10 flex items-center gap-2 sm:right-8 sm:top-8">
            <div
              role="group"
              aria-label={copy.controls.fontModeLabel}
              className="flex rounded-full border border-white/15 bg-black/75 p-1 text-xs text-white/55 shadow-2xl shadow-black/40 backdrop-blur"
            >
              {fontModeOptions.map((mode) => {
                const isActive = fontMode === mode
                const label =
                  mode === 'hand'
                    ? copy.controls.handLabel
                    : copy.controls.mixedLabel

                return (
                  <button
                    key={mode}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => setFontMode(mode)}
                    className={`h-8 rounded-full px-3 transition ${
                      mode === 'hand' ? 'font-hand' : 'font-editorial'
                    } ${
                      isActive
                        ? 'bg-[#f0c979] text-black'
                        : 'text-white/55 hover:text-white'
                    }`}
                  >
                    {label}
                  </button>
                )
              })}
            </div>

            <div
              role="group"
              aria-label={copy.controls.languageLabel}
              className="flex rounded-full border border-white/15 bg-black/75 p-1 text-xs text-white/55 shadow-2xl shadow-black/40 backdrop-blur"
            >
              {languageOptions.map((option) => {
                const isActive = language === option.value

                return (
                  <button
                    key={option.value}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => setLanguage(option.value)}
                    className={`font-hand h-8 min-w-9 rounded-full px-3 transition ${
                      isActive
                        ? 'bg-[#f0c979] text-black'
                        : 'text-white/55 hover:text-white'
                    }`}
                  >
                    {option.label}
                  </button>
                )
              })}
            </div>

            <button
              type="button"
              onClick={() => setReplayKey((key) => key + 1)}
              aria-label={copy.controls.replayLabel}
              title={copy.controls.replayLabel}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-black/75 text-white/55 shadow-2xl shadow-black/40 backdrop-blur transition hover:border-white/30 hover:text-[#f0c979]"
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 16 16"
                className="h-3.5 w-3.5"
                fill="none"
              >
                <path
                  d="M12.5 8A4.5 4.5 0 1 1 11.2 4.8M11.5 2.5V5H9"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
          </div>

          <HeroSection contacts={copy.contacts} intro={copy.intro} />
          <Divider />
          <SkillsSection skills={copy.skills} title={copy.skillsTitle} />
          <Divider />
          <ProjectsSection
            projects={copy.projects}
            title={copy.projectsTitle}
          />
          <Divider />
          <SummarySection
            summary={copy.summary}
            highlights={copy.summaryHighlights}
            title={copy.summaryTitle}
          />

          {showIcp ? (
            <footer className="pt-10 text-center text-xs text-white/35">
              <a
                href="https://beian.miit.gov.cn/"
                target="_blank"
                rel="noreferrer"
                className="transition hover:text-white/65"
              >
                {icpNumber}
              </a>
            </footer>
          ) : null}
        </main>
      </Droplets>
    </AnnotationProvider>
  )
}
