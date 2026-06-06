'use client'
import { useEffect, useRef } from 'react'
import { useReveal } from '@/hooks/useReveal'
import { useApp } from '@/context/AppContext'
import { t } from '@/i18n/translations'
import Footer from '@/components/Footer'
import Navbar from '@/components/Navbar'
import CTASection from '@/components/CTASection'

const TECH_KEYWORDS = [
  'Next.js', 'React', 'TypeScript', 'Node.js', 'PostgreSQL',
  'REST API', 'UI/UX', 'Deploy', 'Git', 'Docker',
  'Tailwind', 'Vercel', '</>', '{ }', '[ ]', '() =>', '#!',
  'npm run', 'git push', 'const', 'async', 'await',
]

function TechBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let animId: number
    let W = 0, H = 0

    interface Node { x: number; y: number; vx: number; vy: number; r: number; hub: boolean; pulse: number }
    interface Kw   { text: string; x: number; y: number; vx: number; vy: number; alpha: number; size: number }

    let nodes: Node[] = []
    let kws:   Kw[]   = []

    const init = () => {
      W = canvas.width  = canvas.offsetWidth
      H = canvas.height = canvas.offsetHeight

      nodes = Array.from({ length: 48 }, (_, i) => ({
        x: Math.random() * W, y: Math.random() * H,
        vx: (Math.random() - 0.5) * 0.38,
        vy: (Math.random() - 0.5) * 0.38,
        r: i % 7 === 0 ? 3 : 1.4,
        hub: i % 7 === 0,
        pulse: Math.random() * Math.PI * 2,
      }))

      kws = TECH_KEYWORDS.map(text => ({
        text,
        x: Math.random() * W, y: Math.random() * H,
        vx: (Math.random() - 0.5) * 0.13,
        vy: (Math.random() - 0.5) * 0.13,
        alpha: 0.028 + Math.random() * 0.028,
        size: 11 + Math.floor(Math.random() * 7),
      }))
    }

    const draw = () => {
      ctx.clearRect(0, 0, W, H)

      // floating tech keywords
      kws.forEach(kw => {
        kw.x += kw.vx; kw.y += kw.vy
        if (kw.x < -120) kw.x = W + 60
        if (kw.x > W + 120) kw.x = -60
        if (kw.y < -20) kw.y = H + 20
        if (kw.y > H + 20) kw.y = -20
        ctx.save()
        ctx.font = `600 ${kw.size}px 'Courier New', monospace`
        ctx.fillStyle = `rgba(177,251,31,${kw.alpha})`
        ctx.fillText(kw.text, kw.x, kw.y)
        ctx.restore()
      })

      // update nodes
      nodes.forEach(n => {
        n.x += n.vx; n.y += n.vy
        n.pulse += 0.018
        if (n.x < 0 || n.x > W) n.vx *= -1
        if (n.y < 0 || n.y > H) n.vy *= -1
      })

      // connections
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const a = nodes[i], b = nodes[j]
          const dx = a.x - b.x, dy = a.y - b.y
          const dist = Math.sqrt(dx * dx + dy * dy)
          if (dist < 170) {
            const t = 1 - dist / 170
            const accent = a.hub || b.hub
            ctx.beginPath()
            ctx.moveTo(a.x, a.y)
            ctx.lineTo(b.x, b.y)
            ctx.strokeStyle = accent
              ? `rgba(177,251,31,${t * 0.28})`
              : `rgba(255,255,255,${t * 0.07})`
            ctx.lineWidth = accent ? 0.9 : 0.5
            ctx.stroke()
          }
        }
      }

      // nodes
      nodes.forEach(n => {
        if (n.hub) {
          const pr = n.r + Math.sin(n.pulse) * 1.8
          const g = ctx.createRadialGradient(n.x, n.y, 0, n.x, n.y, pr * 9)
          g.addColorStop(0, 'rgba(177,251,31,0.18)')
          g.addColorStop(1, 'rgba(177,251,31,0)')
          ctx.beginPath(); ctx.arc(n.x, n.y, pr * 9, 0, Math.PI * 2)
          ctx.fillStyle = g; ctx.fill()
          ctx.beginPath(); ctx.arc(n.x, n.y, pr, 0, Math.PI * 2)
          ctx.fillStyle = 'rgba(177,251,31,0.9)'; ctx.fill()
        } else {
          ctx.beginPath(); ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2)
          ctx.fillStyle = 'rgba(255,255,255,0.22)'; ctx.fill()
        }
      })

      animId = requestAnimationFrame(draw)
    }

    const ro = new ResizeObserver(init)
    ro.observe(canvas)
    init()
    draw()

    return () => { cancelAnimationFrame(animId); ro.disconnect() }
  }, [])

  return <canvas ref={canvasRef} className="absolute inset-0 w-full h-full pointer-events-none" />
}

const PROJECTS_META = [
  {
    number: '01',
    image: '/Corteya-home.png',
    externalUrl: 'https://corte-ya.vercel.app/',
    result: { es: '+40% ventas en 30 días', en: '+40% sales in 30 days' },
    bgColor: 'linear-gradient(135deg,#0a1a0a,#163316,#0d2a0d)',
    tech: ['Next.js', 'MercadoPago', 'PostgreSQL'],
  },
  {
    number: '02',
    image: '/empire-home.png',
    externalUrl: 'https://empire-hair-salon.vercel.app/',
    result: { es: 'x3 eficiencia comercial', en: 'x3 commercial efficiency' },
    bgColor: 'linear-gradient(135deg,#0a0a1e,#16163a,#0f0f28)',
    tech: ['React', 'Typeform', 'Zapier'],
  },
  {
    number: '03',
    image: '/aura-home.png',
    externalUrl: 'https://aura-estetica-liard.vercel.app/',
    result: { es: '0 leads sin respuesta', en: '0 unanswered leads' },
    bgColor: 'linear-gradient(135deg,#1a0a0a,#331616,#2a0d0d)',
    tech: ['React', 'Node.js', 'WhatsApp API'],
  },
]

function MockupBrowser({ bgColor, number, image, externalUrl }: { bgColor: string; number: string; image?: string; externalUrl?: string }) {
  const inner = (
    <div className="w-full rounded-2xl overflow-hidden border border-white/8 shadow-2xl group/mockup cursor-pointer">
      <div className="flex items-center gap-1.5 px-4 py-3 bg-white/[0.04] border-b border-white/6">
        <span className="w-2.5 h-2.5 rounded-full bg-[#ff5f57]" />
        <span className="w-2.5 h-2.5 rounded-full bg-[#febc2e]" />
        <span className="w-2.5 h-2.5 rounded-full bg-[#28c840]" />
        <div className="ml-3 flex-1 h-5 bg-white/[0.06] rounded-md" />
      </div>
      <div className="relative overflow-hidden" style={image ? undefined : { background: bgColor, height: '320px' }}>
        {image ? (
          <>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={image} alt={number} className="w-full h-auto block transition-transform duration-500 group-hover/mockup:scale-105" />
            <div className="absolute inset-0 bg-bg/10 group-hover/mockup:bg-bg/0 transition-colors duration-500" />
          </>
        ) : (
          <>
            <div className="absolute inset-0" style={{ filter: 'blur(18px)', transform: 'scale(1.1)' }}>
              <div className="w-full h-full flex flex-col p-6 gap-3">
                <div className="h-3 bg-white/25 rounded w-2/3" />
                <div className="h-3 bg-white/15 rounded w-1/2" />
                <div className="h-20 rounded-xl bg-accent/40 mt-2" />
                <div className="h-3 bg-white/20 rounded w-3/4" />
                <div className="h-3 bg-white/15 rounded w-1/2" />
                <div className="flex gap-2 mt-2">
                  <div className="h-8 w-24 rounded-lg bg-accent/60" />
                  <div className="h-8 w-24 rounded-lg bg-white/10" />
                </div>
              </div>
            </div>
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="text-[140px] font-black tracking-[-8px] leading-none text-white/[0.06] select-none">
                {number}
              </span>
            </div>
          </>
        )}
      </div>
    </div>
  )

  if (externalUrl) {
    return (
      <a href={externalUrl} target="_blank" rel="noopener noreferrer">
        {inner}
      </a>
    )
  }
  return inner
}

function ProjectEntry({ meta, item, i, lang }: {
  meta: (typeof PROJECTS_META)[0]
  item: { tag: string; name: string; url: string; desc: string }
  i: number
  lang: 'es' | 'en'
}) {
  const { ref, visible } = useReveal()
  const isEven = i % 2 === 0

  return (
    <div ref={ref as React.RefObject<HTMLDivElement>} className="border-t border-white/8 py-12 md:py-20">
      <div className="max-w-[1200px] mx-auto px-5 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16 items-center">

          <div className={`flex flex-col order-2 ${!isEven ? 'md:order-2' : 'md:order-1'} transition-all duration-700 ${
            visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}>
            <div className="flex items-center gap-4 mb-6">
              <span className="text-[11px] font-black text-white/20 tracking-[3px]">{meta.number}</span>
              <span className="text-[10px] font-bold tracking-[2px] uppercase text-accent bg-accent/10 border border-accent/20 px-3 py-1 rounded-full">
                {item.tag}
              </span>
            </div>

            <h2 className="text-[clamp(32px,3.5vw,52px)] font-extrabold tracking-[-2px] leading-[1.05] mb-5 text-fg">
              {item.name}
            </h2>

            <p className="text-muted text-[15.5px] leading-[1.75] mb-6">{item.desc}</p>

            <div className="flex items-center gap-2 mb-8">
              <div className="w-1.5 h-1.5 rounded-full bg-accent" />
              <span className="text-[13px] font-bold text-accent">{meta.result[lang]}</span>
            </div>

            <div className="flex flex-wrap gap-2 mb-10">
              {meta.tech.map(tech => (
                <span key={tech} className="text-[11px] font-semibold text-muted border border-white/8 px-3 py-1.5 rounded-lg">
                  {tech}
                </span>
              ))}
            </div>

            <div className="flex items-center gap-3">
              <a
                href={meta.externalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[12px] text-muted hover:text-accent transition-colors duration-200"
              >
                {item.url} →
              </a>
            </div>
          </div>

          <div className={`order-1 ${!isEven ? 'md:order-1' : 'md:order-2'} transition-all duration-700 delay-150 ${
            visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}>
            <MockupBrowser bgColor={meta.bgColor} number={meta.number} image={meta.image} externalUrl={meta.externalUrl} />
          </div>
        </div>
      </div>
    </div>
  )
}


export default function ProyectosPage() {
  const { ref, visible } = useReveal()
  const { lang } = useApp()
  const tr = t[lang].projects

  return (
    <div className="min-h-screen bg-bg text-fg">
      <Navbar />

      {/* Hero */}
      <section className="relative overflow-hidden pt-[120px] md:pt-[140px] pb-12 md:pb-16 px-5 md:px-12">
        <TechBackground />
        <div className="relative z-10 max-w-[1200px] mx-auto">
          <div
            ref={ref as React.RefObject<HTMLDivElement>}
            className={`transition-all duration-700 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-7'}`}
          >
            <p className="text-[10.5px] font-bold tracking-[2px] uppercase text-accent mb-5">
              {tr.eyebrow}
            </p>
            <h1 className="text-[clamp(36px,6vw,88px)] font-extrabold tracking-[-2px] md:tracking-[-3px] leading-[1.0] mb-6">
              {lang === 'es' ? <>Trabajo que habla<br /><em className="not-italic text-accent">por sí solo.</em></> : <>Work that speaks<br /><em className="not-italic text-accent">for itself.</em></>}
            </h1>
            <p className="text-muted text-[16px] leading-[1.7] max-w-[480px]">
              {lang === 'es'
                ? 'Cada proyecto es una historia de transformación digital real. Sin pantallas de relleno, sin resultados inventados.'
                : 'Each project is a story of real digital transformation. No filler screens, no made-up results.'}
            </p>
          </div>
        </div>
      </section>

      {/* Project list */}
      <div>
        {PROJECTS_META.map((meta, i) => (
          <ProjectEntry key={i} meta={meta} item={tr.items[i]} i={i} lang={lang} />
        ))}
      </div>

      <CTASection basePath="/" />

      <Footer />
    </div>
  )
}
