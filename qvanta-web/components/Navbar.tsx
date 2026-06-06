'use client'
import { useState, useEffect, useRef } from 'react'
import Image from 'next/image'
import { usePathname } from 'next/navigation'
import { useApp } from '@/context/AppContext'
import { t } from '@/i18n/translations'

const SECTION_IDS = ['hero', 'servicios', 'proceso', 'proyectos', 'contacto']

export default function Navbar() {
  const { lang, toggleLang } = useApp()
  const tr = t[lang].nav
  const pathname = usePathname()
  const isHome = pathname === '/'
  const p = isHome ? '' : '/'
  const [active, setActive] = useState<string>('')
  const containerRef = useRef<HTMLDivElement>(null)
  const linkRefs = useRef<(HTMLAnchorElement | null)[]>([])
  const [pill, setPill] = useState({ left: 0, width: 0, opacity: 0 })
  const clickLock = useRef(false)
  const lockTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined)

  const links = [
    { href: `${p}#servicios`, label: tr.services },
    { href: `${p}#proceso`,   label: tr.process  },
    { href: `${p}#proyectos`, label: tr.projects  },
    { href: `${p}#contacto`,  label: tr.contact   },
  ]

  // IntersectionObserver para sección activa
  useEffect(() => {
    const observers = SECTION_IDS.map(id => {
      const el = document.getElementById(id)
      if (!el) return null
      const obs = new IntersectionObserver(
        ([entry]) => { if (entry.isIntersecting && !clickLock.current) setActive(id === 'hero' ? '' : '#' + id) },
        { rootMargin: '-40% 0px -40% 0px', threshold: 0 }
      )
      obs.observe(el)
      return obs
    })
    return () => observers.forEach(o => o?.disconnect())
  }, [])

  // Mide y mueve la píldora al link activo
  useEffect(() => {
    const idx = links.findIndex(l => l.href === active)
    if (idx === -1) {
      setPill(p => ({ ...p, opacity: 0 }))
      return
    }
    const el = linkRefs.current[idx]
    const container = containerRef.current
    if (!el || !container) return
    const eRect = el.getBoundingClientRect()
    const cRect = container.getBoundingClientRect()
    setPill({ left: eRect.left - cRect.left, width: eRect.width, opacity: 1 })
  }, [active, lang])

  return (
    <nav className="fixed top-0 w-full z-[100] px-5 md:px-12 py-4 flex items-center justify-between animate-fade-down">
      <a href="/" className="inline-block transition-all duration-300 hover:scale-[1.06] hover:[filter:drop-shadow(0_0_10px_rgba(177,251,31,0.55))]">
        <Image src="/logoqvantasinfondo.png" alt="Qvanta" width={80} height={32} priority />
      </a>

      {/* Desktop nav pill */}
      <div
        ref={containerRef}
        className="relative hidden md:flex gap-0.5 rounded-full px-1.5 py-1.5 border border-white/8"
        style={{ background: 'rgba(10,10,10,0.80)', backdropFilter: 'blur(16px)', WebkitBackdropFilter: 'blur(16px)' }}
      >
        <div
          className="absolute top-1.5 bottom-1.5 rounded-full pointer-events-none"
          style={{
            left: pill.left, width: pill.width, opacity: pill.opacity,
            background: 'linear-gradient(160deg, rgba(177,251,31,1) 0%, rgba(140,210,10,1) 100%)',
            boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.25)',
            transition: 'left 500ms cubic-bezier(0.34,1.56,0.64,1), width 500ms cubic-bezier(0.34,1.56,0.64,1), opacity 200ms ease',
          }}
        >
          <div className="absolute inset-0 rounded-full bg-gradient-to-b from-white/30 via-white/5 to-transparent" />
        </div>
        {links.map(({ href, label }, i) => (
          <a
            key={href} href={href}
            ref={el => { linkRefs.current[i] = el }}
            onClick={() => {
              setActive(href)
              clickLock.current = true
              clearTimeout(lockTimer.current)
              lockTimer.current = setTimeout(() => { clickLock.current = false }, 1200)
            }}
            className={`relative z-10 text-[13px] font-medium px-[18px] py-1.5 rounded-full transition-colors duration-200 select-none ${
              active === href ? 'text-bg font-semibold' : 'text-muted hover:text-fg'
            }`}
          >
            {label}
          </a>
        ))}
      </div>

      <div className="flex items-center gap-2">
        {/* Language switch — desktop only */}
        <button
          onClick={toggleLang}
          aria-label="Toggle language"
          className="relative hidden md:flex w-[70px] h-[32px] rounded-full border border-white/10 bg-white/[0.06] p-[3px] cursor-pointer"
        >
          <div
            className="absolute top-[3px] bottom-[3px] left-[3px] w-[32px] rounded-full bg-accent"
            style={{ transition: 'transform 300ms cubic-bezier(0.34,1.56,0.64,1)', transform: lang === 'en' ? 'translateX(32px)' : 'translateX(0)' }}
          />
          <span className={`relative z-10 flex-1 flex items-center justify-center text-[11px] font-bold transition-colors duration-200 ${lang === 'es' ? 'text-bg' : 'text-muted'}`}>ES</span>
          <span className={`relative z-10 flex-1 flex items-center justify-center text-[11px] font-bold transition-colors duration-200 ${lang === 'en' ? 'text-bg' : 'text-muted'}`}>EN</span>
        </button>

        <a
          href={`${p}#contacto`}
          className="relative overflow-hidden group border border-white/20 text-fg px-[18px] md:px-[22px] py-[8px] md:py-[9px] rounded-full text-[13px] md:text-[13.5px] font-semibold transition-colors duration-300 hover:text-bg hover:border-transparent"
        >
          <span className="absolute inset-0 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
            style={{ background: 'linear-gradient(160deg,rgba(177,251,31,1) 0%,rgba(140,210,10,1) 100%)', boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.25)' }} />
          <span className="absolute inset-0 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none bg-gradient-to-b from-white/25 via-white/5 to-transparent" />
          <span className="relative z-10">{tr.cta}</span>
        </a>
      </div>
    </nav>
  )
}
