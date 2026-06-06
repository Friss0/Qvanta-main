'use client'
import { useState } from 'react'
import { useReveal } from '@/hooks/useReveal'
import { useApp } from '@/context/AppContext'
import { t } from '@/i18n/translations'

export default function FAQs() {
  const [open, setOpen] = useState<number | null>(null)
  const { ref, visible } = useReveal()
  const { lang } = useApp()
  const tr = t[lang].faqs

  return (
    <section id="faqs" className="px-5 md:px-12 py-16 md:py-[120px] border-t border-white/8 bg-bg-2 relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div style={{ position: 'absolute', top: '-10%', left: '-5%', width: '550px', height: '550px', background: 'radial-gradient(ellipse, rgba(177,251,31,0.04) 0%, transparent 65%)', borderRadius: '50%' }} />
        <div style={{ position: 'absolute', bottom: '5%', right: '5%', width: '350px', height: '350px', background: 'radial-gradient(ellipse, rgba(177,251,31,0.03) 0%, transparent 65%)', borderRadius: '50%' }} />
      </div>
      <div className="max-w-[1200px] mx-auto grid grid-cols-1 md:grid-cols-[1fr_1.5fr] gap-10 md:gap-20 items-start relative z-[1]">

        <div
          ref={ref as React.RefObject<HTMLDivElement>}
          className={`md:sticky md:top-24 transition-all duration-700 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-7'}`}
        >
          <p className="text-[10.5px] font-bold tracking-[2px] uppercase text-accent mb-[14px]">{tr.eyebrow}</p>
          <h2 className="text-[clamp(28px,3.2vw,44px)] font-extrabold tracking-[-1.5px] leading-[1.1] mb-[14px]">{tr.title}</h2>
          <p className="text-muted text-[15.5px] leading-[1.7]">{tr.sub}</p>
        </div>

        <div className="flex flex-col">
          {tr.items.map((faq, i) => (
            <div key={i} className={`border-b border-white/8 ${i === 0 ? 'border-t' : ''}`}>
              <button
                className="w-full bg-transparent border-none text-fg text-[15px] font-semibold text-left py-[22px] flex justify-between items-center gap-5 cursor-pointer hover:text-accent transition-colors duration-200"
                onClick={() => setOpen(open === i ? null : i)}
              >
                {faq.q}
                <span className={`w-[22px] h-[22px] border rounded-full flex items-center justify-center shrink-0 transition-all duration-300 ${open === i ? 'border-accent/40 text-accent' : 'border-white/8 text-muted'}`}>
                  {open === i ? (
                    <svg width="8" height="8" viewBox="0 0 8 8" fill="none">
                      <line x1="1" y1="1" x2="7" y2="7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                      <line x1="7" y1="1" x2="1" y2="7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                    </svg>
                  ) : (
                    <svg width="8" height="8" viewBox="0 0 8 8" fill="none">
                      <line x1="4" y1="1" x2="4" y2="7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                      <line x1="1" y1="4" x2="7" y2="4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                    </svg>
                  )}
                </span>
              </button>
              <div
                className="grid transition-[grid-template-rows] duration-300 ease-in-out"
                style={{ gridTemplateRows: open === i ? '1fr' : '0fr' }}
              >
                <div className="overflow-hidden">
                  <p className="text-muted text-sm leading-[1.7] pb-[22px]">{faq.a}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
