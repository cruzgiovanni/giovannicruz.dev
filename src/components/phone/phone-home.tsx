'use client'

import { useCallback, useEffect, useLayoutEffect, useRef, useState, type ReactNode } from 'react'
import { useLocale } from '@/components/locale-provider'
import { siteConfig } from '@/data/config'
import { getInfo } from '@/data/info'
import { heroContent } from '@/data/lp-info'
import { getReadmeFiles } from '@/data/readme'
import type { Locale } from '@/lib/i18n'
import { cn } from '@/lib/utils'
import { NAME, PORTRAIT } from './phone-art'
import styles from './phone-home.module.css'

const SECTIONS = ['about', 'projects', 'skills', 'contact'] as const

type Section = (typeof SECTIONS)[number]

const copy = {
  en: { back: 'back', portrait: 'Portrait of Giovanni Cruz', x: 'on 𝕏, verified account' },
  pt: { back: 'voltar', portrait: 'Retrato de Giovanni Cruz', x: 'no 𝕏, conta verificada' },
}

const icons: Record<Section, ReactNode> = {
  about: (
    <>
      <circle cx="12" cy="8" r="4" />
      <path d="M4 21c0-4 3.6-6.5 8-6.5s8 2.5 8 6.5" />
    </>
  ),
  projects: <path d="M3 6h6l2 2.5h10V19H3z" />,
  skills: <path d="M8 7l-5 5 5 5M16 7l5 5-5 5" />,
  contact: <path d="M3 5.5h18v13H3zM3.5 6l8.5 7 8.5-7" />,
}

const handles = {
  github: siteConfig.socials.github.split('/').pop(),
  linkedin: siteConfig.socials.linkedin.split('/').pop(),
  x: `@${siteConfig.socials.x.split('/').pop()}`,
  instagram: `@${siteConfig.socials.instagram.split('/').pop()}`,
}

function sectionFromHash() {
  const id = window.location.hash.slice(1)
  return SECTIONS.find((section) => section === id) ?? null
}

function NameLine({ art }: { art: (typeof NAME)['first'] }) {
  return (
    <svg viewBox={art.viewBox} aria-hidden="true">
      <path className={styles.lines} strokeWidth={art.strokeWidth} d={art.lines} />
      <path className={styles.blocks} d={art.blocks} />
    </svg>
  )
}

function SectionContent({ section, locale }: { section: Section; locale: Locale }) {
  const { aboutSection, projects, skillCategories, contactSection } = getInfo(locale)

  if (section === 'about') {
    return (
      <>
        {aboutSection.paragraphs.map((paragraph) => (
          <p key={paragraph}>{paragraph.trim()}</p>
        ))}
        <p className={styles.dim}>{aboutSection.signature}</p>
        <p>
          {aboutSection.stats.map((stat) => (
            <span key={stat.label} className={styles.stat}>
              {stat.value} {stat.label}
            </span>
          ))}
        </p>
      </>
    )
  }

  if (section === 'projects') {
    return projects.map((project) => {
      const url = project.repo ?? project.demo
      return (
        <section key={project.number}>
          <h3>
            {project.title}
            <span>{project.year}</span>
          </h3>
          <p>{project.category}</p>
          {url && (
            <p>
              <a className={styles.link} href={url} target="_blank" rel="noopener noreferrer">
                {url.replace(/^https:\/\/|\/$/g, '')}
              </a>
            </p>
          )}
        </section>
      )
    })
  }

  if (section === 'skills') {
    return skillCategories.map((category) => (
      <section key={category.title}>
        <h3>{category.title}</h3>
        <p>
          {category.technologies.map((technology, index) => (
            <span key={technology}>
              {index > 0 && ', '}
              <span className={styles.nowrap}>{technology}</span>
            </span>
          ))}
        </p>
      </section>
    ))
  }

  return (
    <>
      <div className={styles.contacts}>
        <a href={`mailto:${contactSection.email.value}`}>
          {contactSection.email.label}
          <small>{contactSection.email.value}</small>
        </a>
        {contactSection.socials.map((social) => (
          <a key={social.id} href={social.url} target="_blank" rel="noopener noreferrer">
            {social.name}
            <small>{handles[social.id]}</small>
          </a>
        ))}
      </div>
      <p className={styles.dim}>{contactSection.location.value}</p>
    </>
  )
}

export function PhoneHome() {
  const locale = useLocale()
  const t = copy[locale]
  const files = getReadmeFiles(locale)
  const fileName = (id: Section) => files.find((file) => file.id === id)?.name ?? `${id}.md`

  const [section, setSection] = useState<Section | null>(null)
  const pushed = useRef(false)
  const lastSection = useRef<Section | null>(null)
  const buttons = useRef<Partial<Record<Section, HTMLButtonElement | null>>>({})
  const viewRef = useRef<HTMLDivElement>(null)
  const titleRef = useRef<HTMLHeadingElement>(null)
  const bodyRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const syncWithHash = () => {
      const current = sectionFromHash()
      if (!current) pushed.current = false
      setSection(current)
    }
    syncWithHash()
    window.addEventListener('popstate', syncWithHash)
    return () => window.removeEventListener('popstate', syncWithHash)
  }, [])

  const updateFade = useCallback(() => {
    const body = bodyRef.current
    if (!body) return
    body.toggleAttribute('data-more', body.scrollHeight - body.scrollTop - body.clientHeight > 4)
  }, [])

  const fit = useCallback(() => {
    const view = viewRef.current
    const body = bodyRef.current
    if (!view || !body) return
    view.removeAttribute('data-compact')
    view.toggleAttribute('data-compact', body.scrollHeight > body.clientHeight + 1)
    updateFade()
  }, [updateFade])

  useLayoutEffect(() => {
    if (section) {
      fit()
      titleRef.current?.focus({ preventScroll: true })
    } else if (lastSection.current) {
      buttons.current[lastSection.current]?.focus({ preventScroll: true })
    }
    lastSection.current = section
  }, [section, fit])

  useEffect(() => {
    if (!section) return
    let timer: ReturnType<typeof setTimeout>
    const onResize = () => {
      fit()
      clearTimeout(timer)
      timer = setTimeout(fit, 350)
    }
    document.fonts.ready.then(fit)
    window.addEventListener('resize', onResize)
    return () => {
      clearTimeout(timer)
      window.removeEventListener('resize', onResize)
    }
  }, [section, fit])

  const open = (id: Section) => {
    window.history.pushState(null, '', `#${id}`)
    pushed.current = true
    setSection(id)
  }

  const close = () => {
    if (pushed.current) {
      window.history.back()
      return
    }
    window.history.replaceState(null, '', window.location.pathname + window.location.search)
    setSection(null)
  }

  return (
    <main className={cn('hidden phone:flex', styles.phone)}>
      <div className={styles.identity}>
        <h1 className={styles.name} role="img" aria-label="Giovanni Cruz">
          <NameLine art={NAME.first} />
          <NameLine art={NAME.last} />
        </h1>
        <p className="sr-only">{heroContent[locale].role}</p>
        <div className={cn(styles.portrait, section && styles.portraitInSection)} role="img" aria-label={t.portrait}>
          <pre aria-hidden="true">{PORTRAIT}</pre>
        </div>
      </div>

      {section ? (
        <div ref={viewRef} className={styles.view}>
          <h2 ref={titleRef} tabIndex={-1}>
            ~/{fileName(section)}
          </h2>
          <div ref={bodyRef} className={styles.body} onScroll={updateFade}>
            <SectionContent section={section} locale={locale} />
          </div>
          <button type="button" className={cn(styles.row, styles.back)} onClick={close}>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M15 5l-7 7 7 7" />
            </svg>
            {t.back}
          </button>
        </div>
      ) : (
        <div className={styles.side}>
          <nav className={styles.menu}>
            {SECTIONS.map((id) => (
              <button
                key={id}
                ref={(element) => {
                  buttons.current[id] = element
                }}
                type="button"
                className={styles.row}
                onClick={() => open(id)}
              >
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  {icons[id]}
                </svg>
                {fileName(id).replace(/\.md$/, '')}
                <svg className={styles.chevron} viewBox="0 0 7 12" aria-hidden="true">
                  <path d="M1 1l5 5-5 5" />
                </svg>
              </button>
            ))}
          </nav>
          <a
            className={styles.x}
            href={siteConfig.socials.x}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${handles.x} ${t.x}`}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
            </svg>
            <span>{handles.x}</span>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path
                fillRule="evenodd"
                d="M12 1.5l2.6 2.1 3.3-.3 1 3.2 2.9 1.7-1.2 3.1 1.2 3.1-2.9 1.7-1 3.2-3.3-.3L12 21.1 9.4 19l-3.3.3-1-3.2-2.9-1.7 1.2-3.1-1.2-3.1 2.9-1.7 1-3.2 3.3.3zM10.7 15.9l6-6-1.5-1.5-4.5 4.5-2.1-2.1-1.5 1.5z"
              />
            </svg>
          </a>
        </div>
      )}
    </main>
  )
}
