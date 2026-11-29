import { useEffect, useState } from 'react'
import './App.css'

type Language = 'ru' | 'en'
type Project = {
  name: string
  category: string
  categoryRu: string
  text: string
  textRu: string
  chips: string[]
  color: string
  span: string
  visual: 'netscope' | 'dockforge' | 'vps' | 'crm' | 'ghost'
  status: string
  url: string
}

const copy = {
  ru: {
    nav: ['Проекты', 'Стек', 'Путь', 'Написать'],
    open: 'Открыт к стажировкам и небольшим командным проектам',
    eyebrow: 'FULLSTACK DEVELOPMENT · DEVOPS · LINUX INFRASTRUCTURE',
    hero: 'Создаю веб-продукты и инфраструктуру, на которой они работают.',
    intro: 'Я Миша — Fullstack Developer. Разрабатываю приложения на React и NestJS, разворачиваю их на Linux-серверах и занимаюсь инфраструктурой.',
    showProjects: 'Смотреть проекты', contact: 'Связаться',
    deployIdle: 'Нажми — покажу, как я выкладываю сервис.', deployButton: 'Показать процесс', running: 'Показываю этапы…', finished: 'Готово: этапы процесса показаны.',
    steps: ['Сборка', 'Тесты', 'Выкат'],
    nowTitle: 'Сейчас в работе',
    nowText: 'Threadline — Chrome Extension для организации исследовательских сессий. Расширение отправлено на проверку в Chrome Web Store. Параллельно разрабатывается веб-панель app.threadline.space.',
    storeTitle: 'Chrome Web Store',
    storeText: 'Иконки, скриншоты, политика конфиденциальности и описание подготовлены. Расширение отправлено на проверку.',
    submitted: 'Отправлено', review: 'Проверка', released: 'Релиз',
    stackLabel: 'Стек',
    stack: [
      { title: 'Frontend', text: 'Интерфейсы и одностраничные приложения.', chips: ['React', 'TypeScript', 'JavaScript', 'Vite'], color: 'lilac', span: 'c4' },
      { title: 'Backend', text: 'API, авторизация и базы данных.', chips: ['Node.js', 'NestJS', 'PostgreSQL', 'TypeORM', 'JWT', 'REST API', 'WebSocket'], color: 'lemon', span: 'c4' },
      { title: 'Инфраструктура', text: 'Linux-серверы, контейнеры и защита.', chips: ['Linux', 'Ubuntu', 'Docker', 'Docker Compose', 'Nginx', 'SSL/TLS', 'UFW'], color: 'mint', span: 'c4' },
      { title: 'Автоматизация и безопасность', text: 'Сборки, доставка и защита веб-приложений.', chips: ['Git', 'GitHub Actions', 'CI/CD', 'ModSecurity', 'OWASP CRS'], color: 'tang', span: 'c6' },
      { title: 'Разработка браузера', text: 'От Manifest до расширения Chrome.', chips: ['Chrome Extensions', 'Manifest V3', 'Service Workers'], color: 'blue', span: 'c6' },
    ],
    workflowTitle: 'Как я работаю', workflowText: 'Мой общий подход к разработке. Последовательность и инструменты меняются от проекта к проекту.',
    projectsLabel: 'Проекты',
    threadlineText: 'Chrome Extension для организации исследовательских сессий. Помогает собирать вкладки и источники, группировать их по папкам и тегам, просматривать таймлайн.',
    crmText: 'Веб-приложение для управления клиентами, сделками и задачами.',
    vpsText: 'Мониторинг доступности, нагрузки, диска и SSL с уведомлениями в Telegram.',
    dockforgeText: 'Инструмент для генерации Docker-окружений: Dockerfile, Docker Compose и настройка Nginx.',
    personal: 'Личный проект', tech: 'Технологии',
    plansLabel: 'В планах', dashboardText: 'Веб-панель на app.threadline.space поверх того же API, что и у расширения.', whiteboardText: 'Идея общей доски: совместные изменения через CRDT, WebSocket и Konva.js.', thesis: 'Идея для диплома', notOnlyCode: 'Не только код', history: 'Читаю про историю, особенно про Восточный фронт: интересно разбираться в источниках и хронологии.',
    aboutTitle: 'Коротко обо мне', aboutText: 'Я Миша Зорин, мне 16 лет. Учусь и самостоятельно развиваюсь в Fullstack-разработке и DevOps. Начинал с небольших инструментов для себя: автоматизации, деплоя и мониторинга VPS. Постепенно пришёл к созданию полноценных продуктов, которые объединяют frontend, backend и инфраструктуру. Мне интересно не просто написать приложение, а разобраться, как оно работает целиком: от HTTP-запроса до Linux-сервера.', interests: 'История · изучение технических систем · Linux и инфраструктура · собственные продукты',
    pathTitle: 'Как я шёл к Threadline', journey: [
      ['Инструменты для себя', 'Деплой и мониторинг VPS с управлением через Telegram.'],
      ['GHOST_COLLECTOR', 'Первая версия расширения: кейсы, улики и экспорт в PDF.'],
      ['Threadline', 'Переосмысление идеи в трекер исследований: папки, теги и таймлайн.'],
      ['Боевой сервер', 'Практика с Docker, Nginx, SSL и WAF на базе OWASP CRS.'],
      ['Дальше', 'Релиз Threadline, развитие веб-панели и изучение совместной работы через CRDT.'],
    ] as [string, string][],
    contactTitle: 'Есть интересный проект или возможность поработать в команде? Буду рад обсудить.', sendEmail: 'Написать на Email', copyEmail: 'Скопировать email', copied: 'Скопировано', copyFailed: 'Не удалось скопировать — адрес указан выше.',
    footer: 'Миша, разработчик из России', handmade: 'Сделано вручную, без шаблонов',
  },
  en: {
    nav: ['Projects', 'Stack', 'Path', 'Contact'],
    open: 'Open to internships and small team projects',
    eyebrow: 'FULLSTACK DEVELOPMENT · DEVOPS · LINUX INFRASTRUCTURE',
    hero: 'I build web products and the infrastructure they run on.',
    intro: 'I’m Misha, a Fullstack Developer. I build apps with React and NestJS, deploy them to Linux servers, and work on the infrastructure.',
    showProjects: 'View projects', contact: 'Contact me',
    deployIdle: 'Press to see how I ship a service.', deployButton: 'Show the process', running: 'Showing the steps…', finished: 'Done: the process steps have been shown.',
    steps: ['Build', 'Tests', 'Release'],
    nowTitle: 'Working on now',
    nowText: 'Threadline is a Chrome extension for organizing research sessions. It has been submitted for Chrome Web Store review. The web dashboard at app.threadline.space is being developed in parallel.',
    storeTitle: 'Chrome Web Store',
    storeText: 'Icons, screenshots, privacy policy and listing are ready. The extension is in review.',
    submitted: 'Submitted', review: 'Review', released: 'Release',
    stackLabel: 'Stack',
    stack: [
      { title: 'Frontend', text: 'Interfaces and single-page applications.', chips: ['React', 'TypeScript', 'JavaScript', 'Vite'], color: 'lilac', span: 'c4' },
      { title: 'Backend', text: 'APIs, authorization and databases.', chips: ['Node.js', 'NestJS', 'PostgreSQL', 'TypeORM', 'JWT', 'REST API', 'WebSocket'], color: 'lemon', span: 'c4' },
      { title: 'Infrastructure', text: 'Linux servers, containers and security.', chips: ['Linux', 'Ubuntu', 'Docker', 'Docker Compose', 'Nginx', 'SSL/TLS', 'UFW'], color: 'mint', span: 'c4' },
      { title: 'Automation & Security', text: 'Builds, delivery and web application security.', chips: ['Git', 'GitHub Actions', 'CI/CD', 'ModSecurity', 'OWASP CRS'], color: 'tang', span: 'c6' },
      { title: 'Browser Development', text: 'From Manifest to Chrome extension.', chips: ['Chrome Extensions', 'Manifest V3', 'Service Workers'], color: 'blue', span: 'c6' },
    ],
    workflowTitle: 'How I work', workflowText: 'My general approach to development. The sequence and tools vary from project to project.',
    projectsLabel: 'Projects',
    threadlineText: 'A Chrome extension for organizing research sessions. It collects tabs and sources, groups them into folders and tags, and shows a session timeline.',
    crmText: 'A web app for managing clients, deals and tasks.',
    vpsText: 'Monitors availability, load, disk usage and SSL, with Telegram notifications.',
    dockforgeText: 'A tool for generating Docker environments, including Dockerfile, Docker Compose and Nginx configuration.',
    personal: 'Personal project', tech: 'Technologies',
    plansLabel: 'Planned', dashboardText: 'A web dashboard at app.threadline.space using the same API as the extension.', whiteboardText: 'An idea for a shared canvas with collaborative editing using CRDT, WebSocket and Konva.js.', thesis: 'Thesis idea', notOnlyCode: 'Beyond code', history: 'I read about history, especially the Eastern Front, and like exploring sources and timelines.',
    aboutTitle: 'About me', aboutText: 'I’m Misha Zorin, 16, and I live in Russia. I’m studying and independently developing my skills in fullstack development and DevOps. I started with small tools for myself: automation, VPS deployment and monitoring. Gradually, I moved toward full products that bring together frontend, backend and infrastructure. I’m interested not only in writing an app, but in understanding how it works as a whole—from the HTTP request to the Linux server.', interests: 'History · studying technical systems · Linux and infrastructure · building products',
    pathTitle: 'How I got to Threadline', journey: [
      ['Tools for myself', 'VPS deployment and monitoring controlled through Telegram.'],
      ['GHOST_COLLECTOR', 'The first extension: cases, evidence and PDF export.'],
      ['Threadline', 'Reworked into a research tracker with folders, tags and a timeline.'],
      ['A live server', 'Hands-on practice with Docker, Nginx, SSL and an OWASP CRS WAF.'],
      ['Next', 'Threadline release, a web dashboard and learning collaborative editing with CRDT.'],
    ] as [string, string][],
    contactTitle: 'Have an interesting project or a chance to work with a team? Let’s talk.', sendEmail: 'Email me', copyEmail: 'Copy email', copied: 'Copied', copyFailed: 'Copy failed — the address is above.',
    footer: 'Misha, developer from Russia', handmade: 'Made by hand, no templates',
  },
} satisfies Record<Language, Record<string, unknown>>

const workSteps = {
  ru: [
    ['Разработка', 'React · TypeScript · NestJS'], ['Данные', 'PostgreSQL · API · авторизация'],
    ['Контейнеризация', 'Docker · Docker Compose'], ['Инфраструктура', 'Linux · Nginx · SSL/TLS'],
    ['Автоматизация', 'GitHub Actions · CI/CD'], ['Поддержка', 'Мониторинг · диагностика · исправления'],
  ],
  en: [
    ['Development', 'React · TypeScript · NestJS'], ['Data', 'PostgreSQL · API · auth'],
    ['Containers', 'Docker · Docker Compose'], ['Infrastructure', 'Linux · Nginx · SSL/TLS'],
    ['Automation', 'GitHub Actions · CI/CD'], ['Support', 'Monitoring · diagnostics · fixes'],
  ],
} as const

function App() {
  const [language, setLanguage] = useState<Language>(() => {
    try { return localStorage.getItem('portfolio-language') === 'en' ? 'en' : 'ru' } catch { return 'ru' }
  })
  const [step, setStep] = useState(-1)
  const [deploying, setDeploying] = useState(false)
  const [copyState, setCopyState] = useState<'idle' | 'copied' | 'failed'>('idle')
  const t = copy[language]

  useEffect(() => {
    document.documentElement.lang = language
    document.title = language === 'ru' ? 'Миша — разработчик' : 'Misha — Developer'
  }, [language])

  const changeLanguage = (next: Language) => {
    setLanguage(next)
    try { localStorage.setItem('portfolio-language', next) } catch { /* Storage may be unavailable. */ }
  }

  const showProcess = () => {
    if (deploying) return
    setStep(0)
    setDeploying(true)
    let current = 0
    const advance = () => {
      current += 1
      if (current >= t.steps.length) {
        window.setTimeout(() => setDeploying(false), 380)
        return
      }
      setStep(current)
      window.setTimeout(advance, 700)
    }
    window.setTimeout(advance, 700)
  }

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText('mzdev53@gmail.com')
      setCopyState('copied')
    } catch {
      setCopyState('failed')
    }
    window.setTimeout(() => setCopyState('idle'), 2200)
  }

  const projects: Project[] = [
    { name: 'NetScope', category: 'Infrastructure Visualization', categoryRu: 'Визуализация инфраструктуры', text: 'An infrastructure visualization tool for exploring Linux servers, Docker containers, and network topology through an interactive interface.', textRu: 'Инструмент для изучения Linux-серверов, Docker-контейнеров и сетевой топологии через интерактивную карту инфраструктуры.', chips: ['React', 'TypeScript', 'React Flow', 'NestJS', 'SSH2', 'PostgreSQL', 'TypeORM'], color: 'blue', span: 'c6', visual: 'netscope', status: 'In Development', url: 'https://github.com/mzdevnull/NetScope' },
    { name: 'Dockforge', category: 'Developer Tools / DevOps', categoryRu: 'Инструменты разработчика / DevOps', text: 'A Docker Compose generator that simplifies environment configuration and includes encrypted environment secret management.', textRu: 'Генератор конфигураций Docker Compose с настройкой окружения и зашифрованным хранением секретов.', chips: ['React', 'TypeScript', 'NestJS', 'PostgreSQL', 'TypeORM', 'Node.js Crypto API', 'AES-256-GCM'], color: 'tang', span: 'c6', visual: 'dockforge', status: 'In Development', url: 'https://github.com/mzdevnull/Dockforge-for-me-' },
    { name: 'VPS Checker', category: 'Infrastructure Monitoring', categoryRu: 'Мониторинг инфраструктуры', text: 'A VPS monitoring platform that collects Linux server metrics and infrastructure information through SSH connections.', textRu: 'Платформа мониторинга VPS, которая получает системные показатели и данные об инфраструктуре Linux-серверов по SSH.', chips: ['React', 'TypeScript', 'NestJS', 'PostgreSQL', 'TypeORM', 'SSH2', 'Docker'], color: 'paper', span: 'c6', visual: 'vps', status: 'In Development', url: 'https://github.com/mzdevnull/VPS-checker' },
    { name: 'Simple CRM', category: 'Fullstack Application', categoryRu: 'Fullstack-приложение', text: 'A fullstack CRM application for managing clients, projects, and tasks through a centralized workspace.', textRu: 'Fullstack CRM для управления клиентами, проектами и задачами в едином рабочем пространстве.', chips: ['React', 'TypeScript', 'Vite', 'Node.js', 'Express', 'TypeORM', 'JWT', 'bcrypt'], color: 'lilac', span: 'c6', visual: 'crm', status: 'In Development', url: 'https://github.com/mzdevnull/my-crm-on-express' },
    { name: 'GHOST COLLECTOR', category: 'Browser Extension / Fullstack', categoryRu: 'Браузерное расширение / Fullstack', text: 'A Chrome extension for collecting and organizing research materials through cases, clues, and tags.', textRu: 'Расширение Chrome для сбора и организации материалов исследований по кейсам, уликам и тегам.', chips: ['React', 'TypeScript', 'NestJS', 'PostgreSQL', 'TypeORM', 'Passport', 'JWT', 'Chrome Manifest V3'], color: 'lemon', span: 'c12', visual: 'ghost', status: 'Earlier Project / Archived Development', url: 'https://github.com/mzdevnull/GHOST-COLLECTOR' },
  ]

  return (
    <div className="wrap" id="top">
      <header className="bar">
        <a className="wordmark" href="#top">Миша</a>
        <nav aria-label={language === 'ru' ? 'Разделы' : 'Sections'}>
          {t.nav.map((label, index) => <a href={['#projects', '#stack', '#path', '#contact'][index]} key={label}>{label}</a>)}
        </nav>
        <div className="bar-actions">
          <span className="live"><i />{t.open}</span>
          <div className="seg" role="group" aria-label={language === 'ru' ? 'Язык сайта' : 'Site language'}>
            <button type="button" onClick={() => changeLanguage('ru')} aria-pressed={language === 'ru'}>RU</button>
            <button type="button" onClick={() => changeLanguage('en')} aria-pressed={language === 'en'}>EN</button>
          </div>
        </div>
      </header>

      <main>
        <section className="grid" aria-label={language === 'ru' ? 'Портфолио' : 'Portfolio'}>
          <article className="t blue hero c8 r2 pop">
            <p className="eyebrow-light">{t.eyebrow}</p>
            <h1>{t.hero}</h1>
            <p className="hero-intro">{t.intro}</p>
            <div className="hero-actions">
              <a className="btn" href="#projects">{t.showProjects}</a>
              <a className="hero-contact" href="mailto:mzdev53@gmail.com">{t.contact} ↗</a>
            </div>
            <div className="deploy">
              <button className="btn" id="deploy" type="button" onClick={showProcess} disabled={deploying}>{deploying ? t.running : t.deployButton}</button>
              <ol aria-label={language === 'ru' ? 'Этапы процесса' : 'Process steps'}>
                {t.steps.map((label, index) => <li className={step === index ? 'run' : step > index ? 'ok' : ''} key={label}>{label}</li>)}
              </ol>
              <p id="res" aria-live="polite">{step === t.steps.length - 1 && !deploying ? t.finished : t.deployIdle}</p>
            </div>
          </article>
          <article className="t lemon c4 pop">
            <span className="eyebrow-dark">01 / СЕЙЧАС</span>
            <h2>{t.nowTitle}</h2>
            <p>{t.nowText}</p>
            <a className="tile-link" href="https://app.threadline.space" target="_blank" rel="noreferrer">app.threadline.space ↗</a>
          </article>
          <article className="t mint c4 pop">
            <span className="eyebrow-dark">CHROME EXTENSION</span>
            <h2>{t.storeTitle}</h2>
            <p className="sub">{t.storeText}</p>
            <div className="store-status">
              <div className="ms-labels"><span>{t.submitted}</span><span>{t.review}</span><span>{t.released}</span></div>
              <div className="ms"><i className="on" /><i className="on" /><i /></div>
            </div>
          </article>
        </section>

        <section className="grid" aria-label={language === 'ru' ? 'Основные технологии' : 'Core technologies'}>
          <div className="t deep c12 marq" aria-label={language === 'ru' ? 'Технологии в проектах' : 'Technologies used in projects'}>
            <div className="row">
              {['TypeScript', 'React', 'NestJS', 'PostgreSQL', 'Docker', 'Nginx', 'Chrome MV3', 'ModSecurity'].map((name, index) => <span className={`marq-chip m${index % 5}`} key={`first-${name}`}>{name}</span>)}
              {['TypeScript', 'React', 'NestJS', 'PostgreSQL', 'Docker', 'Nginx', 'Chrome MV3', 'ModSecurity'].map((name, index) => <span className={`marq-chip m${index % 5}`} aria-hidden="true" key={`second-${name}`}>{name}</span>)}
            </div>
          </div>
        </section>

        <section className="grid skills-grid" id="stack" aria-label={t.stackLabel}>
          {t.stack.map((group, index) => <article className={`t ${group.color} ${group.span} skill-tile`} key={group.title}>
            <span className="tile-index">0{index + 1} / 05</span><h2>{group.title}</h2><p className="sub">{group.text}</p>
            <div className="chips">{group.chips.map(chip => <span key={chip}>{chip}</span>)}</div>
          </article>)}
          <article className="t deep c12 workflow-tile" id="workflow">
            <div className="workflow-top"><div><span className="eyebrow-light">END-TO-END</span><h2>{t.workflowTitle}</h2></div><p>{t.workflowText}</p></div>
            <div className="workflow-steps">{workSteps[language].map(([title, detail], index) => <div className="workflow-step" key={title}><span>{String(index + 1).padStart(2, '0')}</span><strong>{title}</strong><small>{detail}</small></div>)}</div>
          </article>
        </section>

        <section className="grid projects-grid" id="projects" aria-label={t.projectsLabel}>
          <header className="projects-heading">
            <span className="eyebrow-dark">{language === 'ru' ? 'ПРОЕКТЫ' : 'PROJECTS'}</span><h2>{language === 'ru' ? 'Инженерные проекты' : 'Selected Engineering Work'}</h2>
            <p>{language === 'ru' ? 'От веб-приложений до серверной инфраструктуры. В этих проектах я изучаю fullstack-разработку, backend-архитектуру, Linux и автоматизацию.' : 'From web applications to server infrastructure. These projects explore fullstack development, backend architecture, Linux, and automation.'}</p>
            <h3>{language === 'ru' ? 'Основные проекты' : 'Featured Projects'}</h3>
          </header>
          {projects.slice(0, 4).map((project, index) => <article className={`t ${project.color} ${project.span} mini-project ${project.visual}`} key={project.name}>
            <span className="tile-index">{language === 'ru' ? 'ПРОЕКТ' : 'PROJECT'} {String(index + 1).padStart(2, '0')} · {language === 'ru' ? project.categoryRu : project.category}</span>
            <h3>{project.name}</h3><p>{language === 'ru' ? project.textRu : project.text}</p>
            <p className="project-status">{language === 'ru' ? 'В разработке' : project.status}</p>
            <div className="chips">{project.chips.map(chip => <span key={chip}>{chip}</span>)}</div>
            <div className="project-visual" aria-hidden="true"><strong>{project.visual === 'netscope' ? (language === 'ru' ? 'Linux-сервер → Docker-сеть → контейнеры' : 'Linux Server → Docker Network → Containers') : project.visual === 'dockforge' ? (language === 'ru' ? 'Генератор Compose · шифрование секретов' : 'Compose Generator · Secrets Encrypted') : project.visual === 'vps' ? (language === 'ru' ? 'Обзор сервера · CPU · память · диск' : 'Server Overview · CPU · Memory · Disk') : (language === 'ru' ? 'Проекты · клиенты · задачи' : 'Projects · Clients · Tasks')}</strong><small>{project.visual === 'netscope' || project.visual === 'dockforge' ? (language === 'ru' ? 'Концепт превью' : 'Concept Preview') : (language === 'ru' ? 'Демо-данные' : 'Demo Data')}</small></div>
            <a className="project-link" href={project.url} target="_blank" rel="noopener noreferrer">{language === 'ru' ? 'Открыть на GitHub ↗' : 'View on GitHub ↗'}</a>
          </article>)}
          <h3 className="projects-subheading">{language === 'ru' ? 'Дополнительный проект' : 'Additional Project'}</h3>
          {projects.slice(4).map(project => <article className={`t ${project.color} ${project.span} mini-project ${project.visual}`} key={project.name}>
            <span className="tile-index">{language === 'ru' ? 'ПРОЕКТ 05' : 'PROJECT 05'} · {language === 'ru' ? project.categoryRu : project.category}</span><h3>{project.name}</h3><p>{language === 'ru' ? project.textRu : project.text}</p>
            <p className="project-status">{language === 'ru' ? 'Предыдущий проект · разработка архивирована' : project.status}</p>
            <div className="chips">{project.chips.map(chip => <span key={chip}>{chip}</span>)}</div>
            <p className="project-note">{language === 'ru' ? 'Ранний эксперимент, повлиявший на идею Threadline.' : 'An earlier experiment that shaped the idea behind Threadline.'}</p>
            <div className="project-visual" aria-hidden="true"><strong>{language === 'ru' ? 'Кейсы · улики · теги · источники' : 'Cases · Clues · Tags · Sources'}</strong><small>{language === 'ru' ? 'Концепт превью' : 'Concept Preview'}</small></div>
            <a className="project-link" href={project.url} target="_blank" rel="noopener noreferrer">{language === 'ru' ? 'Открыть на GitHub ↗' : 'View on GitHub ↗'}</a>
          </article>)}
        </section>

        <section className="grid plans-grid" aria-label={t.plansLabel}>
          <article className="t blue c5 plan-card">
            <span className="tag tag-paper">{t.plansLabel}</span><h2>Threadline Dashboard</h2><p>{t.dashboardText}</p>
            <div className="win" aria-hidden="true"><div className="sb"><i /><i /><i /><i /></div><div className="mn">{Array.from({ length: 6 }, (_, index) => <i key={index} />)}</div></div>
          </article>
          <article className="t tang c4 plan-card">
            <span className="tag">{t.thesis}</span><h2>Live Whiteboard</h2><p>{t.whiteboardText}</p>
            <div className="board" aria-hidden="true"><i className="note note-a" /><i className="note note-b" /><i className="note note-c" /><b className="cur cur-a">Миша</b><b className="cur cur-b">Гость</b></div>
          </article>
          <article className="t lilac c3 plan-card">
            <span className="eyebrow-dark">MZ / PERSONAL</span><h2>{t.notOnlyCode}</h2><p>{t.history}</p>
            <div className="history-mark" aria-hidden="true"><i /><i /><i /><i /><i /><i /><i /><i /></div>
          </article>
        </section>

        <section className="grid" id="path" aria-label={t.pathTitle}>
          <article className="t lemon c5 about-card"><span className="eyebrow-dark">MZ / ABOUT</span><h2>{t.aboutTitle}</h2><p>{t.aboutText}</p><p className="interest-list"><strong>{language === 'ru' ? 'ИНТЕРЕСЫ' : 'INTERESTS'}</strong>{t.interests}</p></article>
          <article className="t paper c7 journey-card"><h2>{t.pathTitle}</h2><ol className="steps">{t.journey.map(([title, detail], index) => <li key={title}><b>{index < 4 ? index + 1 : '→'}</b><div><strong>{title}</strong><span>{detail}</span></div></li>)}</ol></article>
        </section>

        <section className="grid" id="contact" aria-label={language === 'ru' ? 'Контакты' : 'Contact'}>
          <article className="t blue c12 contact-card">
            <span className="eyebrow-light">08 — CONTACT</span><h2>{t.contactTitle}</h2>
            <a className="mail" href="mailto:mzdev53@gmail.com">mzdev53@gmail.com</a>
            <div className="contact-actions"><a className="btn dark" href="mailto:mzdev53@gmail.com">{t.sendEmail}</a><button className="btn dark copy-btn" type="button" onClick={copyEmail}>{copyState === 'copied' ? t.copied : copyState === 'failed' ? t.copyFailed : t.copyEmail}</button></div>
          </article>
        </section>
      </main>

      <footer className="foot"><span>{t.footer}</span><span>{t.handmade}</span></footer>
    </div>
  )
}

export default App
