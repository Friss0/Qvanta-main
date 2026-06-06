'use client'
import { useEffect, useRef } from 'react'
import { useApp } from '@/context/AppContext'
import { t } from '@/i18n/translations'

export default function Hero() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const { lang } = useApp()
  const tr = t[lang].hero

  useEffect(() => {
    const canvas = canvasRef.current as HTMLCanvasElement
    if (!canvas) return
    const ctx = canvas.getContext('2d')!
    const ACCENT = [177, 251, 31]
    const ALPHA_MULT = 1
    const COUNT = 180, MAX_DIST = 170, MOUSE_DIST = 200, REPEL_FORCE = 3.5
    const mouse = { x: -9999, y: -9999, active: false }
    let W = 0, H = 0, animId = 0

    type P = { x: number; y: number; vx: number; vy: number; r: number; a: number }
    let particles: P[] = []

    function resize() { W = canvas.width = canvas.offsetWidth; H = canvas.height = canvas.offsetHeight }
    function makeP(): P {
      return { x: Math.random()*W, y: Math.random()*H, vx:(Math.random()-.5)*.35, vy:(Math.random()-.5)*.35, r:Math.random()*2+.7, a:Math.random()*.55+.25 }
    }
    function updateP(p: P) {
      p.x += p.vx; p.y += p.vy
      if (p.x<0||p.x>W) p.vx*=-1
      if (p.y<0||p.y>H) p.vy*=-1
      if (mouse.active) {
        const dx=p.x-mouse.x, dy=p.y-mouse.y, d=Math.sqrt(dx*dx+dy*dy)
        if(d<MOUSE_DIST&&d>0){ const f=(1-d/MOUSE_DIST)*REPEL_FORCE; p.x+=(dx/d)*f; p.y+=(dy/d)*f }
      }
    }
    function drawP(p: P) {
      let bright=0
      if(mouse.active){ const dx=p.x-mouse.x,dy=p.y-mouse.y,d=Math.sqrt(dx*dx+dy*dy); bright=d<MOUSE_DIST?(1-d/MOUSE_DIST)*.5:0 }
      const baseR = p.r
      ctx.beginPath(); ctx.arc(p.x,p.y,baseR+bright*1.5,0,Math.PI*2)
      ctx.fillStyle=`rgba(${ACCENT},${Math.min(1,(p.a+bright)*ALPHA_MULT)})`; ctx.fill()
    }
    function drawLines() {
      for(let i=0;i<particles.length;i++) for(let j=i+1;j<particles.length;j++){
        const dx=particles[i].x-particles[j].x, dy=particles[i].y-particles[j].y, d=Math.sqrt(dx*dx+dy*dy)
        if(d<MAX_DIST){ ctx.beginPath(); ctx.strokeStyle=`rgba(${ACCENT},${(1-d/MAX_DIST)*.5*ALPHA_MULT})`; ctx.lineWidth=.8; ctx.moveTo(particles[i].x,particles[i].y); ctx.lineTo(particles[j].x,particles[j].y); ctx.stroke() }
      }
      if(mouse.active){
        for(const p of particles){ const dx=p.x-mouse.x,dy=p.y-mouse.y,d=Math.sqrt(dx*dx+dy*dy); if(d<MOUSE_DIST){ ctx.beginPath(); ctx.strokeStyle=`rgba(${ACCENT},${(1-d/MOUSE_DIST)*.7})`; ctx.lineWidth=.8; ctx.moveTo(mouse.x,mouse.y); ctx.lineTo(p.x,p.y); ctx.stroke() } }
        ctx.beginPath(); ctx.arc(mouse.x,mouse.y,3,0,Math.PI*2); ctx.fillStyle=`rgba(${ACCENT},.85)`; ctx.fill()
      }
    }
    function frame() { ctx.clearRect(0,0,W,H); particles.forEach(p=>{updateP(p);drawP(p)}); drawLines(); animId=requestAnimationFrame(frame) }

    const hero = canvas.parentElement as HTMLElement
    const onMove  = (e: MouseEvent) => { const r=canvas.getBoundingClientRect(); mouse.x=e.clientX-r.left; mouse.y=e.clientY-r.top; mouse.active=true }
    const onLeave = () => { mouse.active=false }
    const onResize = () => { resize(); particles.forEach(p=>{p.x=Math.min(p.x,W);p.y=Math.min(p.y,H)}) }

    resize(); particles = Array.from({length:COUNT}, makeP)
    hero.addEventListener('mousemove', onMove)
    hero.addEventListener('mouseleave', onLeave)
    window.addEventListener('resize', onResize)
    frame()
    return () => { cancelAnimationFrame(animId); hero.removeEventListener('mousemove',onMove); hero.removeEventListener('mouseleave',onLeave); window.removeEventListener('resize',onResize) }
  }, [])

  const heroBg = 'radial-gradient(ellipse 80% 60% at 70% -10%, rgba(177,251,31,0.09) 0%, transparent 55%)'
  const overlayBg = 'linear-gradient(to right,rgba(10,10,10,.88) 0%,rgba(10,10,10,.3) 50%,transparent 100%),linear-gradient(to bottom,rgba(10,10,10,.2) 0%,transparent 12%,transparent 80%,rgba(10,10,10,.5) 100%)'

  return (
    <section
      id="hero"
      className="min-h-screen flex items-center px-5 md:px-12 pt-[90px] md:pt-[100px] pb-16 md:pb-20 relative overflow-hidden"
      style={{ background: heroBg }}
    >
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full z-0 pointer-events-none"
        style={{ opacity: 1 }}
      />
      <div className="absolute inset-0 z-[1] pointer-events-none" style={{ background: overlayBg }} />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center max-w-[1200px] mx-auto w-full relative z-[2]">

        {/* Left copy */}
        <div className="flex flex-col">
          <p className="text-[10.5px] font-bold tracking-[2px] uppercase text-muted mb-[22px] animate-fade-up [animation-delay:0.1s]">{tr.eyebrow}</p>
          <h1 className="text-[clamp(38px,5vw,72px)] font-extrabold leading-[1.08] tracking-[-2.5px] mb-6">
            {tr.h1.map((line, i) => {
              const delays = ['0.2s', '0.36s', '0.52s', '0.68s']
              const isLast = i === tr.h1.length - 1
              return (
                <span key={i} className="block">
                  <span className="block animate-line-up" style={{ animationDelay: delays[i] }}>
                    {isLast ? <em className="not-italic text-accent">{line}</em> : line}
                  </span>
                </span>
              )
            })}
          </h1>
          <p className="text-muted text-[15.5px] leading-[1.7] max-w-[420px] mb-9 animate-fade-up [animation-delay:0.75s]">{tr.sub}</p>
          <div className="flex flex-wrap gap-2.5 animate-fade-up [animation-delay:0.9s]">
            <a href="#contacto"  className="bg-accent text-bg px-[26px] py-[13px] rounded-lg text-sm font-bold hover:opacity-85 transition-opacity">{tr.ctaPrimary}</a>
            <a href="#proyectos" className="text-fg px-[26px] py-[13px] rounded-lg text-sm font-semibold border border-white/8 hover:border-accent hover:text-accent transition-colors">{tr.ctaSecondary}</a>
          </div>

          {/* Social proof */}
          <div className="flex items-center gap-3 mt-5 animate-fade-up [animation-delay:1.1s]">
            <div className="flex -space-x-2.5">
              {[{i:'P',bg:'#B1FB1F'},{i:'M',bg:'#60a5fa'},{i:'L',bg:'#c084fc'}].map((a, idx) => (
                <div key={idx} className="w-9 h-9 rounded-full border-2 border-bg flex items-center justify-center text-[12px] font-bold text-bg" style={{ background: a.bg }}>
                  {a.i}
                </div>
              ))}
            </div>
            <div>
              <div className="flex gap-px text-accent text-[13px] leading-none mb-1">★★★★★</div>
              <p className="text-[11px] text-muted leading-none">+5 estrellas en Google</p>
            </div>
          </div>
        </div>

        {/* Right mockups */}
        <div className="relative h-[520px] animate-fade-up [animation-delay:0.45s] hidden lg:block select-none">

          {/* Glow ambiental */}
          <div className="absolute top-10 left-[5%] w-[65%] h-48 bg-accent/[0.07] blur-[72px] rounded-full pointer-events-none" />

          {/* Desktop mockup — notebook frame, glow constante */}
          <div
            className="absolute left-0 top-0 w-[78%] drop-shadow-[0_0_44px_rgba(177,251,31,0.14)] hover:drop-shadow-[0_0_64px_rgba(177,251,31,0.28)] transition-[filter] duration-500 cursor-default z-10"
            style={{ animation: 'floatDesktop 7s ease-in-out infinite' }}
          >
            {/* Pantalla */}
            <div className="rounded-t-2xl overflow-hidden border border-white/10 border-b-0 shadow-[0_28px_72px_rgba(0,0,0,0.6)]">
              {/* Bezel superior con cámara */}
              <div className="h-5 bg-[#1a1a1a] flex items-center justify-center">
                <div className="w-1.5 h-1.5 rounded-full bg-white/20" />
              </div>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/empire-home.png" alt="Empire Hair Salon" className="w-full h-[270px] object-cover object-top block" />
            </div>
            {/* Bisagra */}
            <div className="h-[5px] bg-[#222] border-x border-white/[0.07]" />
            {/* Base / teclado */}
            <div className="h-[14px] bg-gradient-to-b from-[#282828] to-[#1e1e1e] rounded-b-xl border border-t-0 border-white/[0.08] -mx-2 shadow-[0_8px_24px_rgba(0,0,0,0.4)]" />
          </div>

          {/* Mobile mockup — siempre inclinado desde el primer frame */}
          <div
            className="absolute right-0 bottom-0 w-[31%] hover:drop-shadow-[0_0_36px_rgba(177,251,31,0.28)] transition-[filter] duration-500 cursor-default z-10"
            style={{ transform: 'rotate(4deg)', animation: 'floatMobile 5.5s ease-in-out infinite' }}
          >
            <div className="rounded-[36px] overflow-hidden border border-white/10 shadow-[0_24px_56px_rgba(0,0,0,0.65)] bg-[#111]">
              <div className="h-4 bg-[#111] flex items-center justify-center">
                <div className="w-10 h-[8px] bg-[#0a0a0a] rounded-full" />
              </div>
              <div className="overflow-hidden h-[360px]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/mockup-mobile.png" alt="Mobile mockup" className="w-full h-full object-cover object-top block" />
              </div>
              <div className="h-4 bg-[#111] flex items-center justify-center">
                <div className="w-16 h-[3px] bg-white/20 rounded-full" />
              </div>
            </div>
          </div>

          {/* Stat card — flota, misma inclinación que el desktop */}
          <div
            className="absolute bottom-[90px] left-0 right-[31%] z-20 bg-bg-2/90 backdrop-blur-md border border-white/10 rounded-2xl px-5 py-4 flex items-center gap-4 shadow-[0_12px_40px_rgba(0,0,0,0.5)]"
            style={{ animation: 'floatCard 6s ease-in-out infinite 0.6s' }}
          >
            <div className="w-10 h-10 rounded-xl bg-accent/10 border border-accent/20 flex items-center justify-center shrink-0">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#B1FB1F" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/><polyline points="17 6 23 6 23 12"/>
              </svg>
            </div>
            <div>
              <p className="text-[10px] font-bold tracking-[1.5px] uppercase text-muted leading-none mb-1">Tasa de conversión</p>
              <p className="text-[24px] font-black tracking-[-1.5px] leading-none text-accent">×3.2 <span className="text-fg text-[13px] font-semibold tracking-normal">vs. sitio anterior</span></p>
            </div>
            <div className="ml-auto flex items-end gap-[3px] h-8 shrink-0">
              {[28, 42, 35, 58, 50, 76, 100].map((h, i) => (
                <div key={i} className={`w-[5px] rounded-sm ${i === 6 ? 'bg-accent' : 'bg-accent/25'}`} style={{ height: `${h}%` }} />
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}
