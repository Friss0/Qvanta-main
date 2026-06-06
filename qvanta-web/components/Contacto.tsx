'use client'
import { useState, useRef, useEffect, useCallback } from 'react'
import { useReveal } from '@/hooks/useReveal'
import { useApp } from '@/context/AppContext'
import { t } from '@/i18n/translations'

const CONTACT_EMAIL = 'qvanta.studio@gmail.com'
const WHATSAPP_URL  = 'https://wa.me/5491159355881'
const INSTAGRAM_URL = 'https://www.instagram.com/studio.qvanta'

const TOTAL    = 4
const DOT_LIFE = 1800

function TapCaptcha({ onVerify, lang }: { onVerify: () => void; lang: string }) {
  const [phase, setPhase]       = useState<'idle' | 'playing' | 'done' | 'fail'>('idle')
  const [hitCount, setHitCount] = useState(0)
  const [dot, setDot]           = useState<{ x: number; y: number; key: number } | null>(null)
  const [barPct, setBarPct]     = useState(100)
  const hitRef   = useRef(0)
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const rafRef   = useRef<number | null>(null)
  const bornRef  = useRef(0)

  const spawnDot = useCallback(() => {
    if (timerRef.current) clearTimeout(timerRef.current)
    if (rafRef.current)   cancelAnimationFrame(rafRef.current)

    const born = Date.now()
    bornRef.current = born
    setDot({ x: 14 + Math.random() * 72, y: 22 + Math.random() * 48, key: born })
    setBarPct(100)

    const tick = () => {
      const pct = Math.max(0, (1 - (Date.now() - bornRef.current) / DOT_LIFE) * 100)
      setBarPct(pct)
      if (pct > 0) rafRef.current = requestAnimationFrame(tick)
    }
    rafRef.current = requestAnimationFrame(tick)

    timerRef.current = setTimeout(() => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current)
      setPhase('fail')
      setDot(null)
    }, DOT_LIFE)
  }, [])

  function start() {
    hitRef.current = 0
    setHitCount(0)
    setPhase('playing')
    spawnDot()
  }

  function hit() {
    if (rafRef.current) cancelAnimationFrame(rafRef.current)
    if (timerRef.current) clearTimeout(timerRef.current)
    setDot(null)
    const n = hitRef.current + 1
    hitRef.current = n
    setHitCount(n)
    if (n >= TOTAL) {
      setPhase('done')
      onVerify()
    } else {
      setTimeout(spawnDot, 280)
    }
  }

  useEffect(() => () => {
    if (timerRef.current) clearTimeout(timerRef.current)
    if (rafRef.current)   cancelAnimationFrame(rafRef.current)
  }, [])

  const es = lang === 'es'
  const barColor = barPct > 50 ? 'rgb(177,251,31)' : barPct > 25 ? 'rgb(251,211,31)' : 'rgb(251,80,31)'

  return (
    <div className="mb-[17px]">
      <div className="flex items-center justify-between mb-2">
        <label className="block text-[10.5px] font-bold text-muted tracking-[0.5px] uppercase">
          {es ? 'Verificación' : 'Verification'}
        </label>
        {(phase === 'playing' || phase === 'done') && (
          <span className="text-[10px] text-muted tabular-nums">{hitCount}/{TOTAL}</span>
        )}
      </div>

      <div
        className="relative h-[120px] rounded-[14px] border overflow-hidden select-none"
        style={{
          background: 'rgba(255,255,255,0.03)',
          borderColor: phase === 'done'
            ? 'rgba(177,251,31,0.3)'
            : phase === 'fail'
              ? 'rgba(251,80,31,0.3)'
              : 'rgba(255,255,255,0.08)',
          transition: 'border-color 0.4s',
        }}
      >
        {/* Timer bar */}
        {phase === 'playing' && (
          <div
            className="absolute top-0 left-0 h-[3px] rounded-r-full"
            style={{ width: `${barPct}%`, background: barColor, opacity: 0.8, transition: 'background 0.3s' }}
          />
        )}

        {/* Dot */}
        {phase === 'playing' && dot && (
          <button
            key={dot.key}
            type="button"
            className="absolute w-10 h-10 rounded-full bg-accent -translate-x-1/2 -translate-y-1/2 flex items-center justify-center active:scale-75 transition-transform duration-75"
            style={{
              left: `${dot.x}%`,
              top: `${dot.y}%`,
              cursor: 'crosshair',
              boxShadow: '0 0 0 6px rgba(177,251,31,0.12), 0 0 28px rgba(177,251,31,0.5)',
            }}
            onClick={hit}
          >
            <div className="w-3 h-3 rounded-full bg-bg opacity-70" />
          </button>
        )}

        {/* Center states */}
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 pointer-events-none">
          {phase === 'idle' && (
            <>
              <button
                type="button"
                className="pointer-events-auto flex items-center gap-2 text-[12px] font-semibold text-muted border border-white/10 px-4 py-2 rounded-full hover:border-accent/40 hover:text-fg transition-colors"
                onClick={start}
              >
                {es ? 'Iniciar verificación' : 'Start verification'}
                <svg width="9" height="9" viewBox="0 0 24 24" fill="currentColor"><path d="M5 3l14 9-14 9V3z"/></svg>
              </button>
              <span className="text-[10px] text-white/20">
                {es ? `Tocá los ${TOTAL} puntos antes de que desaparezcan` : `Tap all ${TOTAL} dots before they vanish`}
              </span>
            </>
          )}
          {phase === 'done' && (
            <span className="flex items-center gap-2 text-[12px] font-bold text-accent">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="20 6 9 17 4 12"/>
              </svg>
              {es ? 'Verificado — ya podés enviar' : 'Verified — ready to send'}
            </span>
          )}
          {phase === 'fail' && (
            <>
              <span className="text-[11px] text-red-400">{es ? '¡Muy lento! Intentá de nuevo.' : 'Too slow! Try again.'}</span>
              <button
                type="button"
                className="pointer-events-auto text-[11px] text-muted border border-white/10 px-3 py-1.5 rounded-full hover:border-accent/40 hover:text-fg transition-colors"
                onClick={start}
              >
                {es ? 'Reintentar' : 'Retry'}
              </button>
            </>
          )}
        </div>

        {/* Progress pips */}
        {(phase === 'playing' || phase === 'done') && (
          <div className="absolute bottom-3 left-0 right-0 flex justify-center gap-1.5">
            {Array.from({ length: TOTAL }, (_, i) => (
              <div
                key={i}
                className="w-1.5 h-1.5 rounded-full transition-all duration-200"
                style={{ background: i < hitCount ? 'rgb(177,251,31)' : 'rgba(255,255,255,0.12)' }}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default function Contacto() {
  const { ref, visible } = useReveal()
  const { lang } = useApp()
  const tr = t[lang].contact

  const [name, setName]     = useState('')
  const [phone, setPhone]   = useState('')
  const [need, setNeed]     = useState('')
  const [msg, setMsg]       = useState('')
  const [verified, setVerified] = useState(false)
  const [status, setStatus] = useState<'idle' | 'loading' | 'ok' | 'err'>('idle')

  const inputCls = 'w-full bg-white/[0.04] border border-white/8 rounded-[10px] px-[15px] py-3 text-fg text-sm outline-none transition-colors duration-200 focus:border-accent/25 placeholder:text-[#3a3a3a]'

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!verified) return
    setStatus('loading')
    try {
      const res = await fetch(`https://formsubmit.co/ajax/${CONTACT_EMAIL}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          Nombre: name,
          WhatsApp: phone,
          Necesita: need,
          Mensaje: msg,
          _captcha: 'false',
        }),
      })
      setStatus(res.ok ? 'ok' : 'err')
    } catch {
      setStatus('err')
    }
  }

  return (
    <section id="contacto" className="px-5 md:px-12 py-16 md:py-[120px] border-t border-white/8">
      <div className="max-w-[1200px] mx-auto grid grid-cols-1 md:grid-cols-[1fr_1.2fr] gap-10 md:gap-20 items-start">

        <div
          ref={ref as React.RefObject<HTMLDivElement>}
          className={`transition-all duration-700 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-7'}`}
        >
          <p className="text-[10.5px] font-bold tracking-[2px] uppercase text-accent mb-[14px]">{tr.eyebrow}</p>
          <h2 className="text-[clamp(28px,3.2vw,44px)] font-extrabold tracking-[-1.5px] leading-[1.1] mb-[18px]">{tr.title}</h2>
          <p className="text-muted text-[15.5px] leading-[1.7]">{tr.sub}</p>
        </div>

        <div className="bg-bg-2 border border-white/8 rounded-[20px] p-5 md:p-[38px]">
          {status === 'ok' ? (
            <div className="flex flex-col items-center justify-center gap-5 py-12 text-center">
              <div className="w-14 h-14 rounded-full bg-accent/10 border border-accent/20 flex items-center justify-center">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#B1FB1F" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="20 6 9 17 4 12" />
                </svg>
              </div>
              <p className="text-fg text-lg font-bold">{lang === 'es' ? '¡Mensaje enviado!' : 'Message sent!'}</p>
              <p className="text-muted text-sm leading-[1.6]">{lang === 'es' ? 'Te respondemos en menos de 24 hs.' : "We'll get back to you within 24 hours."}</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit}>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-[13px] mb-[17px]">
                <div>
                  <label className="block text-[10.5px] font-bold text-muted mb-2 tracking-[0.5px] uppercase">{tr.nameLabel}</label>
                  <input required type="text" placeholder={tr.namePlaceholder} value={name} maxLength={20} minLength={4} pattern="[A-Za-zÀ-ÖØ-öø-ÿ\s]+" onChange={e => setName(e.target.value.replace(/[^A-Za-zÀ-ÖØ-öø-ÿ\s]/g, ''))} className={inputCls} />
                </div>
                <div>
                  <label className="block text-[10.5px] font-bold text-muted mb-2 tracking-[0.5px] uppercase">{tr.phoneLabel}</label>
                  <input required type="tel" inputMode="numeric" placeholder={tr.phonePlaceholder} value={phone} maxLength={20} minLength={6} pattern="\d{6,}" onChange={e => setPhone(e.target.value.replace(/\D/g, ''))} className={inputCls} />
                </div>
              </div>
              <div className="mb-[17px]">
                <label className="block text-[10.5px] font-bold text-muted mb-2 tracking-[0.5px] uppercase">{tr.needLabel}</label>
                <select required value={need} onChange={e => setNeed(e.target.value)} className={`${inputCls} cursor-pointer`} style={{ appearance: 'none', WebkitAppearance: 'none' }}>
                  <option value="" style={{ background: '#111', color: '#fff' }}>{tr.needDefault}</option>
                  {tr.needOptions.map((opt, i) => <option key={i} style={{ background: '#111', color: '#fff' }}>{opt}</option>)}
                </select>
              </div>
              <div className="mb-[17px]">
                <div className="flex justify-between items-center mb-2">
                  <label className="text-[10.5px] font-bold text-muted tracking-[0.5px] uppercase">{tr.msgLabel}</label>
                  <span className="text-[10px] text-muted">{msg.length}/500</span>
                </div>
                <textarea placeholder={tr.msgPlaceholder} rows={4} value={msg} maxLength={500} onChange={e => setMsg(e.target.value)} className={`${inputCls} resize-none`} />
              </div>

              <TapCaptcha onVerify={() => setVerified(true)} lang={lang} />

              {status === 'err' && (
                <p className="text-red-400 text-xs mb-3">
                  {lang === 'es' ? 'Hubo un error. Intentá de nuevo o escribinos por WhatsApp.' : 'Something went wrong. Try again or contact us on WhatsApp.'}
                </p>
              )}
              <button
                type="submit"
                disabled={status === 'loading' || !verified}
                className="w-full bg-accent text-bg border-none py-[15px] rounded-full text-sm font-bold transition-all mt-1.5 disabled:opacity-30 disabled:cursor-not-allowed"
                style={{ cursor: verified ? 'pointer' : 'not-allowed' }}
              >
                {status === 'loading' ? (lang === 'es' ? 'Enviando...' : 'Sending...') : tr.send}
              </button>
            </form>
          )}
        </div>

      </div>
    </section>
  )
}
