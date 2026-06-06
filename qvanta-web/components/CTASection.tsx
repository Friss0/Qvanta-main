'use client'
import { useEffect, useRef } from 'react'
import { useReveal } from '@/hooks/useReveal'
import { useApp } from '@/context/AppContext'
import { t } from '@/i18n/translations'

export default function CTASection({ basePath = '' }: { basePath?: string }) {
  const canvasRef  = useRef<HTMLCanvasElement>(null)
  const sectionRef = useRef<HTMLElement>(null)
  const { ref, visible } = useReveal()
  const { lang } = useApp()
  const tr = t[lang].cta

  useEffect(() => {
    const canvas  = canvasRef.current as HTMLCanvasElement
    const section = sectionRef.current as HTMLElement
    if (!canvas || !section) return
    const ctx = canvas.getContext('2d')!
    const ACCENT = [177, 251, 31]
    const ALPHA_MULT = 1
    const SPACING = 38, MOUSE_R = 45, REPEL = 22, SPRING = 0.07, DAMP = 0.78
    const mouse = { x: -9999, y: -9999, active: false }
    let W = 0, H = 0, animId = 0
    type Dot = { ox: number; oy: number; x: number; y: number; vx: number; vy: number }
    let dots: Dot[] = []

    function buildGrid() {
      dots = []
      const cols = Math.ceil(W / SPACING) + 2, rows = Math.ceil(H / SPACING) + 2
      const offX = (W % SPACING) / 2, offY = (H % SPACING) / 2
      for (let r = 0; r < rows; r++)
        for (let c = 0; c < cols; c++) { const ox=offX+c*SPACING, oy=offY+r*SPACING; dots.push({ox,oy,x:ox,y:oy,vx:0,vy:0}) }
    }
    function resize() {
      W = canvas.width  = section.offsetWidth
      H = canvas.height = section.offsetHeight
      canvas.style.width  = W + 'px'
      canvas.style.height = H + 'px'
      buildGrid()
    }
    function frame() {
      ctx.clearRect(0, 0, W, H)
      for (const d of dots) {
        let fx=(d.ox-d.x)*SPRING, fy=(d.oy-d.y)*SPRING
        if (mouse.active) { const dx=d.x-mouse.x,dy=d.y-mouse.y,dist=Math.sqrt(dx*dx+dy*dy); if(dist<MOUSE_R&&dist>0){const push=(1-dist/MOUSE_R)*REPEL; fx+=(dx/dist)*push*.12; fy+=(dy/dist)*push*.12} }
        d.vx=(d.vx+fx)*DAMP; d.vy=(d.vy+fy)*DAMP; d.x+=d.vx; d.y+=d.vy
        const ddx=d.x-d.ox, ddy=d.y-d.oy, disp=Math.sqrt(ddx*ddx+ddy*ddy), norm=Math.min(1,disp/REPEL)
        const r = 1.0+norm*1.8
        ctx.beginPath(); ctx.arc(d.x,d.y,r,0,Math.PI*2); ctx.fillStyle=`rgba(${ACCENT},${(.18+norm*.65)*ALPHA_MULT})`; ctx.fill()
      }
      if (mouse.active) { ctx.beginPath(); ctx.arc(mouse.x,mouse.y,3,0,Math.PI*2); ctx.fillStyle=`rgba(${ACCENT},.85)`; ctx.fill() }
      animId = requestAnimationFrame(frame)
    }
    const onMove  = (e: MouseEvent) => { const r=canvas.getBoundingClientRect(); mouse.x=e.clientX-r.left; mouse.y=e.clientY-r.top; mouse.active=true }
    const onLeave = () => { mouse.active=false }
    section.addEventListener('mousemove',  onMove)
    section.addEventListener('mouseleave', onLeave)
    window.addEventListener('resize', () => resize())
    resize(); frame()
    return () => { cancelAnimationFrame(animId); section.removeEventListener('mousemove',onMove); section.removeEventListener('mouseleave',onLeave) }
  }, [])

  return (
    <section
      ref={sectionRef}
      className="border-t border-white/8 px-5 md:px-12 py-20 md:py-[140px] text-center relative overflow-hidden"
      style={{ background: 'radial-gradient(ellipse 70% 100% at 50% 110%, rgba(177,251,31,0.06) 0%, transparent 60%)' }}
    >
      <canvas ref={canvasRef} className="absolute top-0 left-0 pointer-events-none" />
      <div
        ref={ref as React.RefObject<HTMLDivElement>}
        className={`max-w-[660px] mx-auto relative z-[1] transition-all duration-700 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-7'}`}
      >
        <p className="text-[10.5px] font-bold tracking-[2px] uppercase text-accent mb-5">{tr.eyebrow}</p>
        <h2 className="text-[clamp(38px,5vw,64px)] font-extrabold tracking-[-2.5px] leading-[1.05] mb-5">
          {tr.title1}<br/>{tr.title2}<em className="not-italic text-accent">{tr.title3}</em>
        </h2>
        <p className="text-muted text-[15.5px] leading-[1.7] mb-9">{tr.sub}</p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <a href={`${basePath}#contacto`}  className="bg-accent text-bg px-8 py-[15px] rounded-lg text-[15px] font-bold hover:opacity-85 transition-opacity text-center">{tr.primary}</a>
          <a href={`${basePath}#proyectos`} className="text-fg px-8 py-[15px] rounded-lg text-[15px] font-semibold border border-white/8 hover:border-accent hover:text-accent transition-colors text-center">{tr.secondary}</a>
        </div>
      </div>
    </section>
  )
}
