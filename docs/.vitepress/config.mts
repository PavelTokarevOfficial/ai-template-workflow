import { defineConfig } from 'vitepress'

const ruSidebar = [
  {
    text: 'О проекте',
    items: [
      { text: 'Index', link: '/about' }
    ]
  },
  {
    text: 'Рабочий процесс',
    items: [
      { text: 'Index', link: '/workflow/' },
      { text: 'Инженерные принципы', link: '/workflow/engineering-principles' },
      { text: 'Процесс разработки', link: '/workflow/development-process' },
      { text: 'Инициализация проекта', link: '/workflow/project-initialization' },
      { text: 'Требования и обсуждение', link: '/workflow/requirements' },
      { text: 'Ревью и тестирование', link: '/workflow/review-and-testing' },
      { text: 'Работа с Git', link: '/workflow/git' },
      { text: 'Работа с документацией', link: '/workflow/documentation' },
      { text: 'Стандарт документации', link: '/workflow/documentation-standard' }
    ]
  },
  {
    text: 'Архитектура',
    items: [
      { text: 'Index', link: '/architecture/' },
      { text: 'Shortcut', link: '/architecture/shortcut' }
    ]
  },
  {
    text: 'Спецификации',
    items: [
      { text: 'Index', link: '/specifications/' }
    ]
  },
  {
    text: 'Деплой',
    items: [
      { text: 'Index', link: '/deploy/' }
    ]
  }
]

const enSidebar = [
  {
    text: 'About project',
    items: [
      { text: 'Index', link: '/en/about' }
    ]
  },
  {
    text: 'Workflow',
    items: [
      { text: 'Index', link: '/en/workflow/' },
      { text: 'Engineering Mindset', link: '/en/workflow/engineering-principles' },
      { text: 'Development process', link: '/en/workflow/development-process' },
      { text: 'Project initialization', link: '/en/workflow/project-initialization' },
      { text: 'Requirements and discussion', link: '/en/workflow/requirements' },
      { text: 'Review and testing', link: '/en/workflow/review-and-testing' },
      { text: 'Working with Git', link: '/en/workflow/git' },
      { text: 'Working with documentation', link: '/en/workflow/documentation' },
      { text: 'Documentation standard', link: '/en/workflow/documentation-standard' }
    ]
  },
  {
    text: 'Architecture',
    items: [
      { text: 'Index', link: '/en/architecture/' },
      { text: 'Shortcut', link: '/en/architecture/shortcut' }
    ]
  },
  {
    text: 'Specifications',
    items: [
      { text: 'Index', link: '/en/specifications/' }
    ]
  },
  {
    text: 'Deploy',
    items: [
      { text: 'Index', link: '/en/deploy/' }
    ]
  }
]

export default defineConfig({
  title: 'Project Docs',
  description: 'AI-ready project template documentation',
  base: process.env.BASE_PATH || '/',
  rewrites: {
    'ru/:rest*': ':rest*'
  },
  locales: {
    root: {
      label: 'Русский',
      lang: 'ru-RU',
      themeConfig: {
        sidebar: ruSidebar,
        docFooter: { prev: 'Назад', next: 'Далее' },
        outline: { label: 'На этой странице' },
        returnToTopLabel: 'Наверх',
        sidebarMenuLabel: 'Меню',
        darkModeSwitchLabel: 'Оформление',
        langMenuLabel: 'Язык'
      }
    },
    en: {
      label: 'English',
      lang: 'en-US',
      link: '/en/',
      themeConfig: {
        sidebar: enSidebar
      }
    }
  },
  themeConfig: {
    socialLinks: []
  }
})
