'use client'

import { Fragment, useEffect, useState, type CSSProperties } from 'react'
import Droplets from '@/components/canvasui/Droplets'
import Divider from '@/shared/ui/divider'
import HeroSection from './sections/hero'
import ProjectsSection from './sections/projects'
import SkillsSection from './sections/skills'
import SummarySection from './sections/summary'
import {
  defaultLanguage,
  homeCopy,
  icpNumber,
  languageOptions,
} from './model'
import type { Language } from './types'

type HomePageProps = {
  initialLanguage?: Language
  showIcp?: boolean
}

const RAIN_CONTENT_STYLE: CSSProperties = {
  backgroundImage:
    'linear-gradient(90deg, rgb(0 0 0 / 48%), rgb(0 0 0 / 68%) 50%, rgb(0 0 0 / 46%)), linear-gradient(180deg, rgb(0 0 0 / 12%), rgb(0 0 0 / 48%)), url("/resume-rain-background.jpg")',
}

const RAIN_CONTAINER_STYLE: CSSProperties = {
  height: '100dvh',
  overflow: 'hidden',
}

export default function HomePage({
  initialLanguage = defaultLanguage,
  showIcp = false,
}: HomePageProps) {
  const [language, setLanguage] = useState<Language>(initialLanguage)
  const copy = homeCopy[language]

  useEffect(() => {
    document.documentElement.lang = language === 'zh' ? 'zh-CN' : 'en'
  }, [language])

  return (
    <Droplets
      className="resume-droplets bg-black"
      contentClassName="bg-cover bg-[position:42%_center] bg-no-repeat sm:bg-center"
      interactionDistortion={3}
      contentStyle={RAIN_CONTENT_STYLE}
      style={RAIN_CONTAINER_STYLE}
    >
      <main className="mx-auto min-h-screen max-w-2xl px-6 py-20">
        <div className="fixed right-4 top-4 z-10 sm:right-8 sm:top-8">
          <div
            role="group"
            aria-label={copy.controls.languageLabel}
            className="flex items-center gap-1 text-xs drop-shadow-[0_1px_4px_rgba(0,0,0,0.85)]"
          >
            {languageOptions.map((option, index) => {
              const isActive = language === option.value

              return (
                <Fragment key={option.value}>
                  {index > 0 ? (
                    <span
                      aria-hidden="true"
                      className="select-none text-white/30"
                    >
                      /
                    </span>
                  ) : null}
                  <button
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => setLanguage(option.value)}
                    className={`min-h-8 min-w-8 rounded px-1.5 py-1 transition-colors duration-200 ${
                      isActive
                        ? 'font-medium text-white underline decoration-[#f0c979] underline-offset-[6px]'
                        : 'text-white/50 hover:text-white'
                    }`}
                  >
                    {option.label}
                  </button>
                </Fragment>
              )
            })}
          </div>
        </div>

        <HeroSection contacts={copy.contacts} intro={copy.intro} />
        <Divider />
        <SkillsSection groups={copy.skillGroups} title={copy.skillsTitle} />
        <Divider />
        <ProjectsSection
          projects={copy.projects}
          title={copy.projectsTitle}
        />
        <Divider />
        <SummarySection summary={copy.summary} title={copy.summaryTitle} />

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
  )
}
