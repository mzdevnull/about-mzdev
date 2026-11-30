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
    open: 'Fullstack Developer',
    eyebrow: 'FULLSTACK DEVELOPMENT · DEVOPS · LINUX INFRASTRUCTURE',
    hero: 'Создаю fullstack-приложения и изучаю инфраструктуру, которая стоит за ними.',
    intro: 'Я Миша, fullstack-разработчик. Работаю с TypeScript, React, Node.js, NestJS, Express.js и PostgreSQL. Мне интересно разбираться, как устроена система: от API и модели данных до развёртывания.',
    showProjects: 'Смотреть проекты', contact: 'Связаться',
    deployIdle: 'Нажми — покажу, как я выкладываю сервис.', deployButton: 'Показать процесс', running: 'Показываю этапы…', finished: 'Готово: этапы процесса показаны.',
    steps: ['Сборка', 'Тесты', 'Выкат'],
    nowTitle: 'Предыдущий опыт',
    storeTitle: 'Engineering Journey',
    storeText: 'Мои проекты прошли путь от интерфейсов на React и API на NestJS до моделей данных PostgreSQL, Docker-контейнеров, Linux-среды, CI/CD и развёртывания приложений. Так я учусь понимать, как части системы работают вместе.',
    submitted: 'Отправлено', review: 'Проверка', released: 'Релиз',
    stackLabel: 'Стек',
    stack: [
      { title: 'Frontend', text: 'Интерфейсы и одностраничные приложения.', chips: ['React', 'TypeScript', 'JavaScript', 'Vite'], color: 'lilac', span: 'c4' },
      { title: 'Backend', text: 'API, авторизация и базы данных.', chips: ['Node.js', 'NestJS', 'Express.js', 'PostgreSQL', 'TypeORM', 'JWT', 'REST API', 'WebSocket'], color: 'lemon', span: 'c4' },
      { title: 'Инфраструктура', text: 'Linux-серверы, контейнеры и защита.', chips: ['Linux', 'Ubuntu', 'Docker', 'Docker Compose', 'Nginx', 'SSL/TLS', 'UFW'], color: 'mint', span: 'c4' },
      { title: 'Автоматизация и безопасность', text: 'Сборки, доставка и защита веб-приложений.', chips: ['Git', 'GitHub Actions', 'CI/CD', 'ModSecurity', 'OWASP CRS'], color: 'tang', span: 'c12' },
    ],
    workflowTitle: 'Как я работаю', workflowText: 'Мой общий подход к разработке. Последовательность и инструменты меняются от проекта к проекту.',
    projectsLabel: 'Проекты',
    crmText: 'Веб-приложение для управления клиентами, сделками и задачами.',
    vpsText: 'Мониторинг доступности, нагрузки, диска и SSL с уведомлениями в Telegram.',
    dockforgeText: 'Инструмент для генерации Docker-окружений: Dockerfile, Docker Compose и настройка Nginx.',
    personal: 'Личный проект', tech: 'Технологии',
    aboutTitle: 'Обо мне', aboutText: 'Я Миша, fullstack-разработчик. Работаю с TypeScript, React, Node.js, NestJS, Express.js и PostgreSQL. Интересуюсь backend-разработкой, DevOps и системной архитектурой. Мне важно понимать, как система устроена внутри, а не только пользоваться готовыми решениями.', interests: 'Backend · DevOps · системная архитектура · Linux-инфраструктура',
    pathTitle: 'Инженерный путь', journey: [
      ['Первые инструменты', 'Начал изучать веб-разработку, создавая практичные приложения и экспериментируя с JavaScript и TypeScript. Сосредоточился на том, чтобы превращать идеи в работающие программы.'],
      ['Backend-разработка', 'Сосредоточился на серверной части, проектировании API, аутентификации, работе с базами данных и взаимодействии в реальном времени. Изучал WebSocket и более сложную логику приложений.'],
      ['Fullstack-разработка', 'Перешёл к разработке на React, NestJS и PostgreSQL. Стал создавать приложения с аутентификацией, REST API, связями в базе данных и структурированной backend-архитектурой.'],
      ['Инфраструктура и DevOps', 'Расширил работу за пределы приложений: изучал Linux, Docker, Docker Compose, Nginx и CI/CD. Начал развёртывать приложения на VPS и разбираться в устройстве production-среды.'],
      ['Изучение систем', 'Создавал проекты для мониторинга VPS, генерации Docker-конфигураций и визуализации сетевой топологии. Всё больше интересовался связью разработки и инфраструктуры.'],
      ['Текущий фокус', 'Углубляю знания backend-архитектуры, Linux-инфраструктуры, автоматизации развёртывания и надёжности систем, продолжая создавать fullstack-приложения.'],
    ] as [string, string][],
    contactTitle: 'Есть интересный проект или возможность поработать в команде? Буду рад обсудить.', sendEmail: 'Написать на Email', copyEmail: 'Скопировать email', copied: 'Скопировано', copyFailed: 'Не удалось скопировать — адрес указан выше.',
    footer: 'Миша, разработчик из России', handmade: 'Сделано вручную, без шаблонов',
  },
  en: {
    nav: ['Projects', 'Stack', 'Path', 'Contact'],
    open: 'Open to internships and small team projects',
    eyebrow: 'FULLSTACK DEVELOPMENT · DEVOPS · LINUX INFRASTRUCTURE',
    hero: 'I build fullstack applications and explore the infrastructure behind them.',
    intro: 'I’m Misha, a fullstack developer working with TypeScript, React, Node.js, NestJS, Express.js, and PostgreSQL. I like understanding how systems work beneath the interface, from APIs and data models to deployment.',
    showProjects: 'View projects', contact: 'Contact me',
    deployIdle: 'Press to see how I ship a service.', deployButton: 'Show the process', running: 'Showing the steps…', finished: 'Done: the process steps have been shown.',
    steps: ['Build', 'Tests', 'Release'],
    nowTitle: 'Previous Experience',
    storeTitle: 'Engineering Journey',
    storeText: 'My projects have taken me from React interfaces and NestJS APIs to PostgreSQL data models, Docker containers, Linux environments, CI/CD workflows, and application deployment. Each step has helped me understand how the parts of a system work together.',
    submitted: 'Submitted', review: 'Review', released: 'Release',
    stackLabel: 'Stack',
    stack: [
      { title: 'Frontend', text: 'Interfaces and single-page applications.', chips: ['React', 'TypeScript', 'JavaScript', 'Vite'], color: 'lilac', span: 'c4' },
      { title: 'Backend', text: 'APIs, authorization and databases.', chips: ['Node.js', 'NestJS', 'Express.js', 'PostgreSQL', 'TypeORM', 'JWT', 'REST API', 'WebSocket'], color: 'lemon', span: 'c4' },
      { title: 'Infrastructure', text: 'Linux servers, containers and security.', chips: ['Linux', 'Ubuntu', 'Docker', 'Docker Compose', 'Nginx', 'SSL/TLS', 'UFW'], color: 'mint', span: 'c4' },
      { title: 'Automation & Security', text: 'Builds, delivery and web application security.', chips: ['Git', 'GitHub Actions', 'CI/CD', 'ModSecurity', 'OWASP CRS'], color: 'tang', span: 'c12' },
    ],
    workflowTitle: 'How I work', workflowText: 'My general approach to development. The sequence and tools vary from project to project.',
    projectsLabel: 'Projects',
    crmText: 'A web app for managing clients, deals and tasks.',
    vpsText: 'Monitors availability, load, disk usage and SSL, with Telegram notifications.',
    dockforgeText: 'A tool for generating Docker environments, including Dockerfile, Docker Compose and Nginx configuration.',
    personal: 'Personal project', tech: 'Technologies',
    aboutTitle: 'About me', aboutText: 'I’m Misha, a fullstack developer focused on TypeScript, React, Node.js, NestJS, Express.js, and PostgreSQL. I’m interested in backend engineering, DevOps, and system design. I prefer to understand how a system works inside instead of relying on a ready-made solution.', interests: 'Backend engineering · DevOps · system architecture · Linux infrastructure',
    pathTitle: 'Engineering Journey', journey: [
      ['Building My First Tools', 'Started exploring web development by building practical applications and experimenting with JavaScript and TypeScript. Focused on turning ideas into working software.'],
      ['Backend Engineering', 'Focused on server-side development, API design, authentication, database management, and real-time communication. Explored WebSockets and more complex application logic.'],
      ['Fullstack Development', 'Moved into fullstack engineering with React, NestJS, and PostgreSQL. Started building applications with authentication, REST APIs, database relationships, and structured backend architecture.'],
      ['Infrastructure & DevOps', 'Expanded beyond application development into Linux, Docker, Docker Compose, Nginx, and CI/CD. Started deploying applications to VPS servers and learning how production environments work.'],
      ['Exploring Systems', 'Built projects involving VPS monitoring, Docker configuration generation, and network topology visualization. Became increasingly interested in the connection between software engineering and infrastructure.'],
      ['Current Focus', 'Deepening my knowledge of backend architecture, Linux infrastructure, deployment automation, and system reliability while continuing to build fullstack applications.'],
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
    try { return localStorage.getItem('portfolio-language') === 'ru' ? 'ru' : 'en' } catch { return 'en' }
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
      await navigator.clipboard.writeText('misha.zorin.e@gmail.com')
      setCopyState('copied')
    } catch {
      setCopyState('failed')
    }
    window.setTimeout(() => setCopyState('idle'), 2200)
  }

  const projects: Project[] = [
    { name: 'NetScope', category: 'Infrastructure Visualization', categoryRu: 'Визуализация инфраструктуры', text: 'An infrastructure visualization tool for exploring Linux servers, Docker containers, and network topology through an interactive interface.', textRu: 'Инструмент для изучения Linux-серверов, Docker-контейнеров и сетевой топологии через интерактивную карту инфраструктуры.', chips: ['React', 'TypeScript', 'React Flow', 'NestJS', 'SSH2', 'PostgreSQL', 'TypeORM'], color: 'blue', span: 'c6', visual: 'netscope', status: 'In Development', url: 'https://github.com/mzdevnull/NetScope' },
    { name: 'VPS Checker', category: 'Infrastructure Monitoring', categoryRu: 'Мониторинг инфраструктуры', text: 'A VPS monitoring platform that collects Linux server metrics and infrastructure information through SSH connections.', textRu: 'Платформа мониторинга VPS, которая получает системные показатели и данные об инфраструктуре Linux-серверов по SSH.', chips: ['React', 'TypeScript', 'NestJS', 'PostgreSQL', 'TypeORM', 'SSH2', 'Docker'], color: 'paper', span: 'c6', visual: 'vps', status: 'In Development', url: 'https://github.com/mzdevnull/VPS-checker' },
    { name: 'Simple CRM', category: 'Fullstack Application', categoryRu: 'Fullstack-приложение', text: 'A fullstack CRM application for managing clients, projects, and tasks through a centralized workspace.', textRu: 'Fullstack CRM для управления клиентами, проектами и задачами в едином рабочем пространстве.', chips: ['React', 'TypeScript', 'Vite', 'Node.js', 'Express', 'TypeORM', 'JWT', 'bcrypt'], color: 'lilac', span: 'c6', visual: 'crm', status: 'In Development', url: 'https://github.com/mzdevnull/my-crm-on-express' },
    { name: 'GHOST COLLECTOR', category: 'Browser Extension / Fullstack', categoryRu: 'Браузерное расширение / Fullstack', text: 'A Chrome extension for collecting and organizing research materials through cases, clues, and tags.', textRu: 'Расширение Chrome для сбора и организации материалов исследований по кейсам, уликам и тегам.', chips: ['React', 'TypeScript', 'NestJS', 'PostgreSQL', 'TypeORM', 'Passport', 'JWT', 'Chrome Manifest V3'], color: 'lemon', span: 'c6', visual: 'ghost', status: 'Earlier Project / Archived Development', url: 'https://github.com/mzdevnull/GHOST-COLLECTOR' },
  ]

  return (
    <div className="wrap" id="top">
      <header className="bar">
        <a className="wordmark" href="#top">Misha</a>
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
              <a className="hero-contact" href="mailto:misha.zorin.e@gmail.com">{t.contact} ↗</a>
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
            <span className="eyebrow-dark">01 / {language === 'ru' ? 'ПРЕДЫДУЩИЙ ОПЫТ' : 'PREVIOUS EXPERIENCE'}</span>
            <h2>{t.nowTitle}</h2>
            <p>{language === 'ru' ? 'Летняя стажировка в Hyranse · завершена' : 'Summer internship at Hyranse · Completed'}</p>
          </article>
          <article className="t mint c4 pop">
            <span className="eyebrow-dark">{language === 'ru' ? 'ИНЖЕНЕРНАЯ ПРАКТИКА' : 'ENGINEERING PRACTICE'}</span>
            <h2>{t.storeTitle}</h2>
            <p className="sub">{t.storeText}</p>
            <div className="store-status">
              <div className="ms-labels"><span>Fullstack</span><span>Backend</span><span>{language === 'ru' ? 'Инфраструктура' : 'Infrastructure'}</span></div>
              <div className="ms"><i className="on" /><i className="on" /><i className="on" /></div>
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
          {projects.slice(0, 3).map((project, index) => <article className={`t ${project.color} ${project.span} mini-project ${project.visual}`} key={project.name}>
            <span className="tile-index">{language === 'ru' ? 'ПРОЕКТ' : 'PROJECT'} {String(index + 1).padStart(2, '0')} · {language === 'ru' ? project.categoryRu : project.category}</span>
            <h3>{project.name}</h3><p>{language === 'ru' ? project.textRu : project.text}</p>
            <p className="project-status">{language === 'ru' ? 'В разработке' : project.status}</p>
            <div className="chips">{project.chips.map(chip => <span key={chip}>{chip}</span>)}</div>
            <div className="project-visual" aria-hidden="true"><strong>{project.visual === 'netscope' ? (language === 'ru' ? 'Linux-сервер → Docker-сеть → контейнеры' : 'Linux Server → Docker Network → Containers') : project.visual === 'dockforge' ? (language === 'ru' ? 'Генератор Compose · шифрование секретов' : 'Compose Generator · Secrets Encrypted') : project.visual === 'vps' ? (language === 'ru' ? 'Обзор сервера · CPU · память · диск' : 'Server Overview · CPU · Memory · Disk') : (language === 'ru' ? 'Проекты · клиенты · задачи' : 'Projects · Clients · Tasks')}</strong><small>{project.visual === 'netscope' || project.visual === 'dockforge' ? (language === 'ru' ? 'Концепт превью' : 'Concept Preview') : (language === 'ru' ? 'Демо-данные' : 'Demo Data')}</small></div>
            <a className="project-link" href={project.url} target="_blank" rel="noopener noreferrer">{language === 'ru' ? 'Открыть на GitHub ↗' : 'View on GitHub ↗'}</a>
          </article>)}
          {projects.slice(3).map(project => <article className={`t ${project.color} ${project.span} mini-project ${project.visual}`} key={project.name}>
            <span className="tile-index">{language === 'ru' ? 'ПРОЕКТ 05' : 'PROJECT 05'} · {language === 'ru' ? project.categoryRu : project.category}</span><h3>{project.name}</h3><p>{language === 'ru' ? project.textRu : project.text}</p>
            <p className="project-status">{language === 'ru' ? 'Предыдущий проект · разработка архивирована' : project.status}</p>
            <div className="chips">{project.chips.map(chip => <span key={chip}>{chip}</span>)}</div>
            <p className="project-note">{language === 'ru' ? 'Ранний эксперимент с браузерным расширением.' : 'An earlier browser extension experiment.'}</p>
            <div className="project-visual" aria-hidden="true"><strong>{language === 'ru' ? 'Кейсы · улики · теги · источники' : 'Cases · Clues · Tags · Sources'}</strong><small>{language === 'ru' ? 'Концепт превью' : 'Concept Preview'}</small></div>
            <a className="project-link" href={project.url} target="_blank" rel="noopener noreferrer">{language === 'ru' ? 'Открыть на GitHub ↗' : 'View on GitHub ↗'}</a>
          </article>)}
        </section>

        <section className="grid" id="path" aria-label={t.pathTitle}>
          <article className="t lemon c5 about-card"><span className="eyebrow-dark">MZ / ABOUT</span><h2>{t.aboutTitle}</h2><p>{t.aboutText}</p><p className="interest-list"><strong>{language === 'ru' ? 'ИНТЕРЕСЫ' : 'INTERESTS'}</strong>{t.interests}</p></article>
          <article className="t paper c7 journey-card"><h2>{t.pathTitle}</h2><ol className="steps">{t.journey.map(([title, detail], index) => <li key={title}><b>{String(index + 1).padStart(2, '0')}</b><div><strong>{title}</strong><span>{detail}</span></div></li>)}</ol></article>
        </section>

        <section className="grid" id="contact" aria-label={language === 'ru' ? 'Контакты' : 'Contact'}>
          <article className="t blue c12 contact-card">
            <span className="eyebrow-light">08 — CONTACT</span><h2>{t.contactTitle}</h2>
            <a className="mail" href="mailto:misha.zorin.e@gmail.com">misha.zorin.e@gmail.com</a>
            <div className="contact-actions"><a className="btn dark" href="mailto:misha.zorin.e@gmail.com">{t.sendEmail}</a><button className="btn dark copy-btn" type="button" onClick={copyEmail}>{copyState === 'copied' ? t.copied : copyState === 'failed' ? t.copyFailed : t.copyEmail}</button></div>
          </article>
        </section>
      </main>

      <footer className="foot"><span>{t.footer}</span><span>{t.handmade}</span></footer>
    </div>
  )
}

export default App
