'use client'
import { useEffect } from 'react'
import { useReveal } from '@/hooks/useReveal'
import { useApp } from '@/context/AppContext'
import { t } from '@/i18n/translations'

// Reemplazá esta URL con tu link real de Calendly
const CALENDLY_URL = 'https://calendly.com/qvanta-studio/30min'

export default function Agenda() {
  const { ref, visible } = useReveal()
  const { lang } = useApp()
  const tr = t[lang].agenda

  useEffect(() => {
    const script = document.createElement('script')
    script.src = 'https://assets.calendly.com/assets/external/widget.js'
    script.async = true
    document.head.appendChild(script)
    return () => {
      if (document.head.contains(script)) document.head.removeChild(script)
    }
  }, [])

  return (
    <section id="agenda" className="px-5 md:px-12 py-16 md:py-[120px] border-t border-white/8 bg-bg-2">
      <div className="max-w-[1200px] mx-auto">
        <div
          ref={ref as React.RefObject<HTMLDivElement>}
          className={`text-center mb-12 transition-all duration-700 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-7'}`}
        >
          <p className="text-[10.5px] font-bold tracking-[2px] uppercase text-accent mb-[14px]">{tr.eyebrow}</p>
          <h2 className="text-[clamp(28px,3.2vw,44px)] font-extrabold tracking-[-1.5px] leading-[1.1] mb-3">{tr.title}</h2>
          <p className="text-muted text-[15px] leading-[1.7]">{tr.sub}</p>
        </div>

        <div className="rounded-[20px] overflow-hidden border border-white/8">
          <div
            className="calendly-inline-widget w-full"
            data-url={`${CALENDLY_URL}?hide_gdpr_banner=1&background_color=0a0a0a&text_color=ffffff&primary_color=B1FB1F`}
            style={{ minWidth: '320px', height: '700px' }}
          />
        </div>
      </div>
    </section>
  )
}
