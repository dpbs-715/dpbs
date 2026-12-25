import type { InlineHighlight } from '@/shared/ui/annotated-text'
import type { ContactItem, FontMode, Language, ProjectItem } from './types'

type HomeCopy = {
  controls: {
    fontModeLabel: string
    handLabel: string
    mixedLabel: string
    languageLabel: string
    replayLabel: string
  }
  intro: {
    label: string
    name: string
    title: string
    description: string
    highlights: InlineHighlight[]
  }
  contacts: ContactItem[]
  skillsTitle: string
  skills: string[]
  projectsTitle: string
  projects: ProjectItem[]
  summaryTitle: string
  summary: string
  summaryHighlights: InlineHighlight[]
}

export const icpNumber = '鲁ICP备2026022066号'

const skills: string[] = [
  'Vue 3',
  'TypeScript',
  'Vite',
  'Nuxt',
  'UniApp',
  'Element Plus',
  'Pinia',
  'Three.js',
  'Node.js',
  'Java',
  'Spring Boot',
  'Spring Cloud',
  'MyBatis',
  'MySQL / Redis',
  'Elasticsearch',
  'WebSocket / MQTT',
  'AI-Assisted Development',
]

const contacts: ContactItem[] = [
  {
    label: 'Email',
    value: '840886454@qq.com',
    href: 'mailto:840886454@qq.com',
  },
  {
    label: 'GitHub',
    value: 'github.com/dpbs-715',
    href: 'https://github.com/dpbs-715',
  },
]

export const homeCopy: Record<Language, HomeCopy> = {
  en: {
    controls: {
      fontModeLabel: 'Typography mode',
      handLabel: 'Hand',
      mixedLabel: 'Mixed',
      languageLabel: 'Switch to Chinese',
      replayLabel: 'Replay ink strokes',
    },
    intro: {
      label: 'RESUME',
      name: 'DPBS',
      title: 'Frontend Engineer / Vue, TypeScript & Java',
      description:
        'I build enterprise frontends, component systems, and Java-backed product workflows with a strong bias toward maintainable delivery and practical AI-assisted development.',
      highlights: [
        {
          phrase: 'practical AI-assisted development',
          type: 'highlight',
          tone: 'gold-wash',
          multiline: true,
        },
      ],
    },
    contacts: [
      ...contacts,
      {
        label: 'Location',
        value: 'China / Remote',
      },
    ],
    skillsTitle: 'Skills',
    skills,
    projectsTitle: 'Projects',
    projects: [
      {
        title: 'Picket',
        href: 'https://github.com/dpbs-715/Picket',
        description:
          'An open-source macOS workbench built with Tauri 2 (Rust), React, and TypeScript. AI-assisted C-Push groups selected changes into focused commits, writes commit messages, and pushes while preserving unselected local changes. Picket also manages local development services and streams their logs.',
      },
      {
        title: 'Skills',
        href: 'https://github.com/dpbs-715/skills',
        description:
          'A personal rules and skills repository for AI coding agents. It separates durable engineering rules, task-triggered skill packages, upstream documentation sources, vendored skills, and TypeScript scripts for syncing and linking skills into local agent directories.',
      },
      {
        title: 'AskFlow',
        href: 'https://github.com/dpbs-715/AskFlow',
        description:
          'A team review tool built with Vue, TypeScript, Hono, and SQLite. Organizers use the CLI to preview and publish questions for participants to answer independently. They can then compare responses question by question, confirm decisions, and add follow-ups without changing the shared link.',
      },
      {
        title: 'Vunio',
        href: 'https://github.com/dpbs-715/vunio',
        description:
          'A Vue 3.5 + TypeScript component library template built around Turborepo, pnpm, VitePress docs, shared hooks, directives, utilities, lint presets, changesets, and package publishing workflows.',
      },
      {
        title: 'AI Design',
        href: 'https://github.com/dpbs-715/ai-design',
        description:
          'An AI-assisted visual page design workbench built as a pnpm and Turborepo monorepo. It combines a Vue 3 canvas editor with materials, layers, properties, data sources, and Monaco scripting; a NestJS backend; and a LangGraph agent workflow backed by PostgreSQL and Redis.',
      },
      {
        title: 'JuiceWord',
        href: 'https://github.com/dpbs-715/JuiceWord',
        description:
          'A TypeScript browser extension for selection-based translation. Built with WXT, React, Chrome extension APIs, local chrome.storage configuration, a native content-script floating panel, and OpenAI-compatible chat completions.',
      },
      {
        title: 'XSwitch',
        href: 'https://github.com/dpbs-715/XSwitch',
        description:
          'A server-local Xray subscription switching panel built with Next.js, React, and TypeScript. It refreshes subscriptions, parses vmess, vless, trojan, and ss nodes, checks TCP latency, writes selected outbound config with backups, and restarts Xray safely.',
      },
      {
        title: 'DPBS Resume Site',
        href: 'https://github.com/dpbs-715/dpbs',
        description:
          'A minimal personal resume site using Next.js App Router, React, TypeScript, and Tailwind CSS. Designed as a small public surface for keeping profile content, dependency hygiene, and deployment workflow clean.',
      },
    ],
    summaryTitle: 'Summary',
    summary:
      'Frontend engineer with 5+ years of experience across enterprise management systems, IoT dashboards, mobile mini-programs, SSR websites, and data-heavy business workflows. My early Java full-stack work with Spring Boot, MyBatis, MySQL, Redis, and Elasticsearch makes me comfortable reading backend contracts, shaping APIs with backend teams, and handling product workflows end to end. I care about reusable architecture, typed contracts, build tooling, and turning AI coding tools into a reliable part of everyday engineering.',
    summaryHighlights: [
      {
        phrase: '5+ years',
        type: 'circle',
        tone: 'amber',
        multiline: false,
        padding: [3, 8],
      },
    ],
  },
  zh: {
    controls: {
      fontModeLabel: '字体模式',
      handLabel: '全手写',
      mixedLabel: '混排',
      languageLabel: 'Switch to English',
      replayLabel: '重播手绘笔迹',
    },
    intro: {
      label: '简历',
      name: 'DPBS',
      title: '前端工程师 / Vue、TypeScript 与 Java',
      description:
        '我专注于企业级前端、组件系统，以及由 Java 后端支撑的产品流程，重视可维护交付和实用的 AI 辅助开发。',
      highlights: [
        {
          phrase: '实用的 AI 辅助开发',
          type: 'highlight',
          tone: 'gold-wash',
          multiline: true,
        },
      ],
    },
    contacts: [
      ...contacts,
      {
        label: '所在地',
        value: '中国 / 远程',
      },
    ],
    skillsTitle: '技能',
    skills,
    projectsTitle: '项目',
    projects: [
      {
        title: 'Picket',
        href: 'https://github.com/dpbs-715/Picket',
        description:
          '一个基于 Tauri 2（Rust）、React 和 TypeScript 的开源 macOS 开发工作台。AI 辅助的 C-Push 会把勾选的改动拆成多次提交、生成提交说明并推送，保留未选中的本地改动。还可以集中启停本地开发服务、查看实时日志。',
      },
      {
        title: 'Skills',
        href: 'https://github.com/dpbs-715/skills',
        description:
          '一个面向 AI coding agents 的个人规则与技能仓库，将长期工程规则、任务触发型 skill packages、上游文档源、vendored skills，以及用于同步和链接本地 agent 技能目录的 TypeScript 脚本分层管理。',
      },
      {
        title: 'AskFlow',
        href: 'https://github.com/dpbs-715/AskFlow',
        description:
          '一个基于 Vue、TypeScript、Hono 和 SQLite 的团队评审工具。发起人通过命令行预览并发布确认单，参与者打开链接就能独立作答。发起人可以逐题对比意见、采纳答复，并沿用原链接继续追问。',
      },
      {
        title: 'Vunio',
        href: 'https://github.com/dpbs-715/vunio',
        description:
          '一个 Vue 3.5 + TypeScript 组件库模板，围绕 Turborepo、pnpm、VitePress 文档、共享 hooks、directives、utilities、lint 预设、changesets 和发包流程构建。',
      },
      {
        title: 'AI Design',
        href: 'https://github.com/dpbs-715/ai-design',
        description:
          '一个基于 pnpm 和 Turborepo monorepo 构建的 AI 辅助可视化页面设计工作台，集成了具备物料、图层、属性、数据源和 Monaco 脚本编辑能力的 Vue 3 画布编辑器、NestJS 服务端、LangGraph Agent 工作流，并使用 PostgreSQL 和 Redis 持久化数据。',
      },
      {
        title: 'JuiceWord',
        href: 'https://github.com/dpbs-715/JuiceWord',
        description:
          '一个用于划词翻译的 TypeScript 浏览器插件，基于 WXT、React、Chrome extension APIs 和本地 chrome.storage 配置构建，支持右键触发翻译，并用原生 content script 浮层展示 OpenAI 兼容接口返回的结果。',
      },
      {
        title: 'XSwitch',
        href: 'https://github.com/dpbs-715/XSwitch',
        description:
          '一个运行在服务器本地的 Xray 订阅切换面板，支持刷新订阅、解析 vmess、vless、trojan、ss 节点、检测 TCP 延迟、带备份写入选中出站配置，并安全重启 Xray。',
      },
      {
        title: 'DPBS Resume Site',
        href: 'https://github.com/dpbs-715/dpbs',
        description:
          '一个使用 Next.js App Router、React、TypeScript 和 Tailwind CSS 构建的极简个人简历站点，用于维护公开资料、依赖健康和部署流程。',
      },
    ],
    summaryTitle: '总结',
    summary:
      '拥有 5 年以上前端经验，覆盖企业管理系统、IoT 数据看板、移动端小程序、SSR 网站和数据密集型业务流程。早期 Java 全栈经历包括 Spring Boot、MyBatis、MySQL、Redis 和 Elasticsearch，这让我能更顺畅地理解后端契约、与后端团队协作设计 API，并端到端推进产品流程。我关注可复用架构、类型化契约、构建工具，以及把 AI 编码工具变成日常工程中可靠的一部分。',
    summaryHighlights: [
      {
        phrase: '5 年以上',
        type: 'circle',
        tone: 'amber',
        multiline: false,
        padding: [3, 8],
      },
    ],
  },
}

export const languageOptions: { label: string; value: Language }[] = [
  { label: 'EN', value: 'en' },
  { label: '中', value: 'zh' },
]

export const fontModeOptions: FontMode[] = ['mixed', 'hand']

export const defaultLanguage: Language = 'en'

export const defaultFontMode: FontMode = 'mixed'

export function resolveLanguage(value: unknown): Language | null {
  if (value === 'en' || value === 'zh') {
    return value
  }

  return null
}
