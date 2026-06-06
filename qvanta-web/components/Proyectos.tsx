'use client'
import { useRef, useState, useEffect } from 'react'
import Link from 'next/link'
import { useReveal } from '@/hooks/useReveal'
import { useApp } from '@/context/AppContext'
import { t } from '@/i18n/translations'

const IFRAME_RENDER_WIDTH = 1280

function IframePreview({ src, title, url, height, previewImg }: { src: string; title: string; url: string; height: number; previewImg?: string }) {
  const containerRef = useRef<HTMLDivElement>(null)
  const [scale, setScale] = useState(1)

  useEffect(() => {
    const el = containerRef.current
    if (!el) return
    const update = () => {
      const w = el.offsetWidth
      if (w > 0) setScale(w / IFRAME_RENDER_WIDTH)
    }
    update()
    const ro = new ResizeObserver(update)
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  return (
    <div className="relative shrink-0 bg-[#0a0a0a]" style={{ height }}>
      {/* Browser chrome */}
      <div className="flex items-center gap-1.5 px-3 py-2 bg-white/[0.06] relative z-10 border-b border-white/[0.06]">
        <span className="w-2 h-2 rounded-full bg-[#ff5f57]" />
        <span className="w-2 h-2 rounded-full bg-[#febc2e]" />
        <span className="w-2 h-2 rounded-full bg-[#28c840]" />
        <span className="ml-2 text-[10px] text-white/30 truncate">{url}</span>
      </div>
      {/* Content area */}
      <div ref={containerRef} className="group/iframe absolute inset-0 top-[33px] overflow-hidden">
        {/* Static image preview — visible by default, fades out on hover */}
        {previewImg && (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={previewImg}
            alt={title}
            className="absolute inset-0 w-full h-full object-cover object-top pointer-events-none transition-opacity duration-300 group-hover/iframe:opacity-0 z-10"
          />
        )}
        {/* Iframe — preloads in background, becomes visible + interactive on hover */}
        <iframe
          src={src}
          title={title}
          style={{
            width: IFRAME_RENDER_WIDTH,
            height: scale > 0 ? Math.round((height - 33) / scale) : height - 33,
            transform: `scale(${scale})`,
            transformOrigin: 'top left',
            border: 0,
            display: 'block',
          }}
          className="pointer-events-none opacity-0 transition-opacity duration-300 group-hover/iframe:opacity-100 group-hover/iframe:pointer-events-auto"
        />
        {/* Hover badge */}
        <div className="absolute bottom-3 right-3 z-20 pointer-events-none opacity-0 group-hover/iframe:opacity-100 transition-opacity duration-300">
          <span className="text-[10px] font-semibold tracking-[1.5px] uppercase text-accent bg-bg/80 border border-accent/25 px-2.5 py-1 rounded-full backdrop-blur-sm">
            Interactivo
          </span>
        </div>
      </div>
    </div>
  )
}

function ProjectCard({
  project, index, bgColor, href, delay, featured = false, iframeSrc, iframePreviewImg, previewImg, externalHref,
}: {
  project: { tag: string; name: string; url: string; desc: string }
  index: number
  bgColor: string
  href: string
  delay: string
  featured?: boolean
  iframeSrc?: string
  iframePreviewImg?: string
  previewImg?: string
  externalHref?: string
}) {
  const { ref, visible } = useReveal()

  const baseClass = `group/card relative bg-bg-2 border border-white/8 rounded-2xl overflow-hidden flex flex-col h-full hover:border-accent/40 transition-all duration-500 ${
    visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
  }`

  const preview = iframeSrc ? (
    <IframePreview src={iframeSrc} title={project.name} url={project.url} height={featured ? 390 : 155} previewImg={iframePreviewImg} />
  ) : previewImg ? (
    <div className={`relative overflow-hidden shrink-0 ${featured ? 'h-[390px]' : 'h-[155px]'}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={previewImg} alt={project.name} className="absolute inset-0 w-full h-full object-cover object-top transition-transform duration-500 group-hover/card:scale-105" />
      <div className="absolute inset-0 bg-bg/20 group-hover/card:bg-bg/0 transition-colors duration-500" />
    </div>
  ) : (
    <div className={`relative overflow-hidden shrink-0 ${featured ? 'h-[390px]' : 'h-[155px]'}`}>
      <div
        className="absolute inset-0 flex flex-col"
        style={{ background: bgColor, filter: 'blur(10px)', transform: 'scale(1.08)' }}
      >
        <div className="flex items-center gap-1.5 px-3 py-2.5 bg-white/[0.06] shrink-0">
          <span className="w-2 h-2 rounded-full bg-[#ff5f57]" />
          <span className="w-2 h-2 rounded-full bg-[#febc2e]" />
          <span className="w-2 h-2 rounded-full bg-[#28c840]" />
        </div>
        <div className="flex-1 p-5 flex flex-col gap-2.5">
          <div className="h-2.5 bg-white/30 rounded w-3/4" />
          <div className="h-2.5 bg-white/20 rounded w-1/2" />
          <div className="h-12 rounded-xl bg-accent/50 mt-1" />
          <div className="h-2.5 bg-white/20 rounded w-2/3" />
          <div className="h-2.5 bg-white/15 rounded w-1/3" />
        </div>
      </div>
      <div className="absolute inset-0 bg-bg/72 group-hover/card:bg-bg/50 transition-colors duration-500" />
      <div className="absolute inset-0 flex flex-col items-center justify-center gap-3">
        <span className="text-[80px] font-black tracking-[-5px] leading-none text-white/8 group-hover/card:text-white/15 transition-colors duration-500 select-none">
          0{index + 1}
        </span>
        <span className="text-[10px] font-bold tracking-[2.5px] uppercase text-accent bg-accent/10 border border-accent/25 px-3 py-1 rounded-full">
          {project.tag}
        </span>
      </div>
    </div>
  )

  const content = (
    <div className={`flex flex-col justify-center flex-1 ${featured ? 'p-6' : 'px-6 py-5'}`}>
      <h3 className="text-[18px] font-bold tracking-[-0.3px] mb-2 text-fg">{project.name}</h3>
      <p className="text-muted text-sm leading-[1.7]">{project.desc}</p>
    </div>
  )

  if (iframeSrc) {
    return (
      <div
        ref={ref as React.RefObject<HTMLDivElement>}
        className={baseClass}
        style={{ transitionDelay: visible ? '0s' : delay }}
      >
        {preview}
        {content}
      </div>
    )
  }

  return (
    <Link
      href={externalHref ?? href}
      ref={ref as React.RefObject<HTMLAnchorElement>}
      className={`${baseClass} cursor-pointer`}
      style={{ transitionDelay: visible ? '0s' : delay }}
      {...(externalHref ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
    >
      {preview}
      {content}
    </Link>
  )
}

export default function Proyectos() {
  const { ref, visible } = useReveal()
  const { lang } = useApp()
  const tr = t[lang].projects

  const hrefs = ['/proyectos', '/proyectos', '/proyectos']

  return (
    <section id="proyectos" className="px-5 md:px-12 py-16 md:py-[100px] border-t border-white/8 relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none"
        style={{ backgroundImage: 'radial-gradient(rgba(196,255,61,0.04) 1px, transparent 1px)', backgroundSize: '28px 28px' }}
      />
      <div className="absolute inset-0 pointer-events-none">
        <div style={{ position: 'absolute', top: '50%', right: '-5%', transform: 'translateY(-50%)', width: '500px', height: '500px', background: 'radial-gradient(ellipse, rgba(177,251,31,0.045) 0%, transparent 65%)', borderRadius: '50%' }} />
        <div style={{ position: 'absolute', bottom: '0%', left: '10%', width: '300px', height: '300px', background: 'radial-gradient(ellipse, rgba(177,251,31,0.03) 0%, transparent 65%)', borderRadius: '50%' }} />
      </div>
      <div className="max-w-[1200px] mx-auto relative z-[1]">
        <div
          ref={ref as React.RefObject<HTMLDivElement>}
          className={`text-center mb-12 transition-all duration-700 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-7'}`}
        >
          <p className="text-[10.5px] font-bold tracking-[2px] uppercase text-accent mb-[14px]">{tr.eyebrow}</p>
          <h2 className="text-[clamp(28px,3.2vw,44px)] font-extrabold tracking-[-1.5px] leading-[1.1] mb-3">{tr.title}</h2>
          <p className="text-muted text-[15px] leading-[1.7] max-w-[380px] mx-auto">
            Cada proyecto, una historia de crecimiento real.
          </p>
        </div>

        {/* Magazine grid */}
        <div
          className="hidden lg:grid gap-4"
          style={{ gridTemplateColumns: '2fr 1fr', gridTemplateRows: '280px 280px' }}
        >
          <div style={{ gridRow: '1 / 3' }}>
            <ProjectCard project={tr.items[0]} index={0} bgColor={tr.screenBg[0]} href={hrefs[0]} delay="0s" featured iframeSrc="https://corte-ya.vercel.app/" iframePreviewImg="/Corteya-home.png" />
          </div>
          <ProjectCard project={tr.items[1]} index={1} bgColor={tr.screenBg[1]} href={hrefs[1]} delay="0.1s" previewImg="/empire-home.png" externalHref="https://empire-hair-salon.vercel.app/" />
          <ProjectCard project={tr.items[2]} index={2} bgColor={tr.screenBg[2]} href={hrefs[2]} delay="0.2s" previewImg="/aura-home.png" />
        </div>

        {/* Mobile: single column */}
        <div className="flex flex-col gap-4 lg:hidden">
          {tr.items.map((p, i) => (
            <ProjectCard key={i} project={p} index={i} bgColor={tr.screenBg[i]} href={hrefs[i]} delay={`${i * 0.1}s`} iframeSrc={i === 0 ? 'https://corte-ya.vercel.app/' : undefined} iframePreviewImg={i === 0 ? '/Corteya-home.png' : undefined} previewImg={i === 1 ? '/empire-home.png' : i === 2 ? '/aura-home.png' : undefined} externalHref={i === 1 ? 'https://empire-hair-salon.vercel.app/' : undefined} />
          ))}
        </div>

        {/* Ver todos */}
        <div className="flex justify-center mt-8">
          <Link
            href="/proyectos"
            className="group inline-flex items-center gap-3 bg-accent text-bg px-9 py-[15px] rounded-full text-[14px] font-bold tracking-[-0.2px] transition-all duration-300 hover:shadow-[0_0_44px_rgba(177,251,31,0.38)] hover:scale-[1.04]"
          >
            Ver todos los proyectos
            <svg
              className="transition-transform duration-300 group-hover:translate-x-1"
              width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"
            >
              <path d="M5 12h14M13 6l6 6-6 6"/>
            </svg>
          </Link>
        </div>
      </div>
    </section>
  )
}

