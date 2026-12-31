export type ContactItem = {
  label: string
  value: string
  href?: string
}

export type SkillGroup = {
  category: string
  items: string[]
}

export type ProjectItem = {
  title: string
  description: string
  href?: string
}

export type Language = 'en' | 'zh'
