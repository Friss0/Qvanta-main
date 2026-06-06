'use client'
import { useEffect, useRef, useState } from 'react'
import { useReveal } from '@/hooks/useReveal'
import { useApp } from '@/context/AppContext'
import { t } from '@/i18n/translations'

const ICONS = [
  <svg key="0" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/></svg>,
  <svg key="1" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>,
  <svg key="2" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="M20.4 14.5 16 10 4 20"/></svg>,
  <svg key="3" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>,
  <svg key="4" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>,
  <svg key="5" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z"/><path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z"/></svg>,
]

function TimelineStep({
  step, index, active, elRef,
}: {
  step: { title: string; desc: string }
  index: number
  active: boolean
  elRef: React.RefCallback<HTMLDivElement>
}) {
  const isLeft = index % 2 === 0

  const card = (
    <div className="max-w-[360px] w-full bg-bg border border-white/8 rounded-2xl p-6 hover:border-accent/30 transition-colors duration-300">
      <div className="flex items-center gap-2 mb-3">
        <div className="text-accent">{ICONS[index]}</div>
        <span className="text-[10.5px] font-bold text-accent tracking-[1px]">0{index + 1}</span>
      </div>
      <h3 className="text-[17px] font-bold tracking-[-0.3px] mb-2 text-fg">{step.title}</h3>
      <p className="text-muted text-sm leading-[1.7]">{step.desc}</p>
    </div>
  )

  return (
    <div ref={elRef} className="flex items-center relative z-[1]">
      <div className="flex-1 flex justify-end pr-8">
        {isLeft && (
          <div className={`transition-all duration-700 ${active ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'}`}>
            {card}
          </div>
        )}
      </div>

      <div className="shrink-0 w-12 flex justify-center">
        <div className={`w-11 h-11 rounded-full border-2 flex items-center justify-center font-black text-[11px] tracking-tight transition-all duration-500 ${
          active
            ? 'border-accent bg-accent text-bg shadow-[0_0_24px_rgba(196,255,61,0.4)] scale-100'
            : 'border-white/15 bg-bg-2 text-muted scale-75'
        }`}>
          {String(index + 1).padStart(2, '0')}
        </div>
      </div>

      <div className="flex-1 pl-8">
        {!isLeft && (
          <div className={`transition-all duration-700 ${active ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'}`}>
            {card}
          </div>
        )}
      </div>
    </div>
  )
}

export default function Proceso() {
  const { ref: titleRef, visible: titleVisible } = useReveal()
  const stepEls = useRef<(HTMLDivElement | null)[]>([])
  const [active, setActive] = useState<boolean[]>([])
  const { lang } = useApp()
  const tr = t[lang].process
  const N = tr.steps.length

  useEffect(() => {
    function update() {
      // Un step se activa cuando su centro cruza el 65% del viewport
      const trigger = window.innerHeight * 0.65
      const next = stepEls.current.map(el => {
        if (!el) return false
        const { top, height } = el.getBoundingClientRect()
        return top + height / 2 < trigger
      })
      setActive(prev =>
        prev.length === next.length && prev.every((v, i) => v === next[i]) ? prev : next
      )
    }

    window.addEventListener('scroll', update, { passive: true })
    update()
    return () => window.removeEventListener('scroll', update)
  }, [])

  // La línea llena hasta el último dot activo
  const lastActive = active.lastIndexOf(true)
  const lineFill = lastActive < 0 ? 0 : (lastActive + 1) / N

  return (
    <section id="proceso" className="px-5 md:px-12 py-16 md:py-[100px] border-t border-white/8 bg-bg-2 relative overflow-hidden">
      {/* Background: radial glow centrado en la línea del timeline */}
      <div className="absolute inset-0 pointer-events-none">
        <div style={{ position: 'absolute', top: '10%', left: '50%', transform: 'translateX(-50%)', width: '600px', height: '600px', background: 'radial-gradient(ellipse, rgba(177,251,31,0.055) 0%, transparent 65%)', borderRadius: '50%' }} />
        <div style={{ position: 'absolute', bottom: '5%', left: '50%', transform: 'translateX(-50%)', width: '400px', height: '400px', background: 'radial-gradient(ellipse, rgba(177,251,31,0.03) 0%, transparent 65%)', borderRadius: '50%' }} />
      </div>

      {/* Corner brackets */}
      <div className="absolute top-8 left-8 pointer-events-none hidden xl:block">
        <div className="w-7 h-px bg-accent/25" />
        <div className="w-px h-7 bg-accent/25" />
      </div>
      <div className="absolute top-8 right-8 pointer-events-none hidden xl:flex flex-col items-end">
        <div className="w-7 h-px bg-accent/25" />
        <div className="w-px h-7 bg-accent/25" />
      </div>
      <div className="absolute bottom-8 left-8 pointer-events-none hidden xl:flex flex-col">
        <div className="w-px h-7 bg-accent/25" />
        <div className="w-7 h-px bg-accent/25" />
      </div>
      <div className="absolute bottom-8 right-8 pointer-events-none hidden xl:flex flex-col items-end">
        <div className="w-px h-7 bg-accent/25" />
        <div className="w-7 h-px bg-accent/25" />
      </div>

      {/* Left vertical label */}
      <div className="absolute left-5 inset-y-0 pointer-events-none hidden xl:flex items-center justify-center">
        <span
          className="text-[8.5px] font-bold tracking-[4px] uppercase text-accent/20"
          style={{ writingMode: 'vertical-lr', transform: 'rotate(180deg)' }}
        >
          Proceso · Qvanta Studio
        </span>
      </div>

      {/* Right step counter */}
      <div className="absolute right-5 inset-y-0 pointer-events-none hidden xl:flex items-center justify-center">
        <div className="flex flex-col items-center gap-3">
          {Array.from({ length: N }, (_, i) => (
            <div key={i} className="flex items-center gap-2">
              <span
                className="text-[8px] font-bold tabular-nums transition-all duration-500"
                style={{ color: active[i] ? 'rgba(177,251,31,0.75)' : 'rgba(177,251,31,0.22)' }}
              >
                {String(i + 1).padStart(2, '0')}
              </span>
              <div
                className="w-[5px] h-[5px] rounded-full transition-all duration-500"
                style={{
                  background: active[i] ? 'rgb(177,251,31)' : 'rgba(177,251,31,0.18)',
                  boxShadow: active[i] ? '0 0 8px rgba(177,251,31,0.55)' : 'none',
                }}
              />
            </div>
          ))}
        </div>
      </div>
      <div className="max-w-[1200px] mx-auto">
        <div
          ref={titleRef as React.RefObject<HTMLDivElement>}
          className={`text-center mb-16 transition-all duration-700 ${titleVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-7'}`}
        >
          <p className="text-[10.5px] font-bold tracking-[2px] uppercase text-accent mb-[14px]">{tr.eyebrow}</p>
          <h2 className="text-[clamp(28px,3.2vw,44px)] font-extrabold tracking-[-1.5px] leading-[1.1] mb-4">{tr.title}</h2>
          <p className="text-muted text-[15px] leading-[1.7] max-w-[460px] mx-auto">{tr.sub}</p>
        </div>

        {/* Mobile: single column */}
        <div className="flex flex-col md:hidden">
          {tr.steps.map((step, i) => (
            <div
              key={i}
              ref={el => { if (el) stepEls.current[i] = el }}
              className="flex gap-4"
            >
              <div className="flex flex-col items-center">
                <div className={`w-9 h-9 rounded-full border-2 flex items-center justify-center font-black text-[10px] shrink-0 transition-all duration-500 ${
                  active[i] ? 'border-accent bg-accent text-bg shadow-[0_0_18px_rgba(196,255,61,0.4)]' : 'border-white/15 bg-bg text-muted'
                }`}>
                  {String(i + 1).padStart(2, '0')}
                </div>
                {i < N - 1 && <div className="w-px flex-1 mt-2 min-h-[16px]" style={{ background: active[i] ? 'rgba(196,255,61,0.5)' : 'rgba(255,255,255,0.08)' }} />}
              </div>
              <div className="pb-6 flex-1">
                <div className={`bg-bg border border-white/8 rounded-2xl p-5 transition-all duration-700 ${active[i] ? 'opacity-100 translate-x-0 border-accent/20' : 'opacity-50 translate-x-2'}`}>
                  <div className="flex items-center gap-2 mb-2">
                    <div className="text-accent">{ICONS[i]}</div>
                    <span className="text-[10px] font-bold text-accent tracking-[1px]">0{i + 1}</span>
                  </div>
                  <h3 className="text-[16px] font-bold tracking-[-0.3px] mb-2 text-fg">{step.title}</h3>
                  <p className="text-muted text-sm leading-[1.7]">{step.desc}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Desktop: zigzag timeline */}
        <div className="hidden md:block relative">
          <div
            className="absolute left-1/2 top-5 bottom-5 w-px -translate-x-px pointer-events-none"
            style={{ background: 'rgba(255,255,255,0.08)' }}
          />
          <div
            className="absolute left-1/2 top-5 bottom-5 w-px -translate-x-px pointer-events-none origin-top"
            style={{
              background: 'linear-gradient(to bottom, rgba(196,255,61,0.85), rgba(196,255,61,0.25) 70%, rgba(196,255,61,0.05))',
              transform: `scaleY(${lineFill})`,
              transition: 'transform 0.5s cubic-bezier(0.4,0,0.2,1)',
            }}
          />
          <div className="flex flex-col gap-10">
            {tr.steps.map((step, i) => (
              <TimelineStep
                key={i}
                step={step}
                index={i}
                active={active[i] ?? false}
                elRef={el => { if (el) stepEls.current[i] = el }}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
