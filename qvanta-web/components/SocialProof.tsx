'use client'
import { useEffect, useRef } from 'react'
import { useReveal } from '@/hooks/useReveal'
import { useApp } from '@/context/AppContext'
import { t } from '@/i18n/translations'

function useCarousel(trackRef: React.RefObject<HTMLDivElement | null>, direction: 1 | -1) {
  useEffect(() => {
    const track = trackRef.current as HTMLDivElement
    if (!track) return
    const speed = 0.28 * direction
    let x = direction === -1 ? 0 : -(track.scrollWidth / 2)
    let animId = 0, dragging = false, dragStartX = 0, dragStartVal = 0

    function half() { return track.scrollWidth / 2 }
    function loop() {
      if (!dragging) { x += speed; if (x<-half()) x+=half(); if (x>0) x-=half() }
      track.style.transform = `translateX(${x}px)`
      animId = requestAnimationFrame(loop)
    }
    const onDown = (cx: number) => { dragging=true; dragStartX=cx; dragStartVal=x }
    const onMove = (cx: number) => { if(!dragging)return; x=dragStartVal+(cx-dragStartX); if(x<-half())x+=half(); if(x>0)x-=half() }
    const onUp   = () => { dragging=false }

    track.addEventListener('mousedown',  e=>{e.preventDefault();onDown(e.clientX)})
    window.addEventListener('mousemove', e=>onMove(e.clientX))
    window.addEventListener('mouseup',   onUp)
    track.addEventListener('touchstart', e=>onDown(e.touches[0].clientX), {passive:true})
    track.addEventListener('touchmove',  e=>onMove(e.touches[0].clientX), {passive:true})
    track.addEventListener('touchend',   onUp)
    loop()
    return () => { cancelAnimationFrame(animId) }
  }, [trackRef, direction])
}

export default function SocialProof() {
  const reviewsRef = useRef<HTMLDivElement>(null)
  const { ref, visible } = useReveal()
  const { lang } = useApp()
  const tr = t[lang].proof

  useCarousel(reviewsRef, 1)

  const testsDouble = [...tr.testimonials, ...tr.testimonials]

  return (
    <section id="social-proof" className="border-t border-white/8 overflow-hidden">
      <div
        ref={ref as React.RefObject<HTMLDivElement>}
        className={`text-center px-5 md:px-12 pt-16 md:pt-[100px] pb-10 md:pb-16 transition-all duration-700 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-7'}`}
      >
        <p className="text-[10.5px] font-bold tracking-[2px] uppercase text-accent mb-[14px]">{tr.eyebrow}</p>
        <h2 className="text-[clamp(28px,3.2vw,44px)] font-extrabold tracking-[-1.5px] leading-[1.1]">{tr.title}</h2>
      </div>

      <div className="pt-4 pb-16 overflow-hidden select-none">
        <p className="text-center text-[10.5px] font-bold tracking-[2px] uppercase text-muted mb-6">{tr.reviewsLabel}</p>
        <div ref={reviewsRef} className="flex gap-3.5 w-max cursor-grab active:cursor-grabbing" style={{willChange:'transform'}}>
          {testsDouble.map((item, i) => (
            <div key={i} className="w-[280px] bg-bg-2 border border-white/8 rounded-[14px] p-[22px] shrink-0 hover:border-accent transition-colors duration-200">
              <p className="text-accent text-[12px] tracking-[2px] mb-2.5">★★★★★</p>
              <p className="text-muted text-[13.5px] leading-[1.65] mb-4">{item.text}</p>
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 bg-bg-3 border border-white/8 rounded-full flex items-center justify-center text-[12px] font-extrabold text-accent shrink-0">{item.initial}</div>
                <div>
                  <p className="text-[13px] font-semibold text-fg">{item.name}</p>
                  <p className="text-[11px] text-muted">{item.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
