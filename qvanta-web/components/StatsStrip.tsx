'use client'
import { useEffect, useState } from 'react'
import { useReveal } from '@/hooks/useReveal'
import { useApp } from '@/context/AppContext'
import { t } from '@/i18n/translations'

function parseNum(raw: string) {
  const match = raw.match(/^([^\d]*)(\d+\.?\d*)(.*)$/)
  if (!match) return { prefix: '', value: 0, suffix: raw, decimals: 0 }
  const value = parseFloat(match[2])
  return { prefix: match[1], value, suffix: match[3], decimals: match[2].includes('.') ? 1 : 0 }
}

function Stat({ num, label, delay }: { num: string; label: string; delay: string }) {
  const { ref, visible } = useReveal()
  const [count, setCount] = useState(0)
  const { prefix, value, suffix, decimals } = parseNum(num)

  useEffect(() => {
    if (!visible) return
    const duration = 1400
    const startTime = performance.now()
    let raf: number
    function tick(now: number) {
      const progress = Math.min((now - startTime) / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      const current = value * eased
      setCount(decimals > 0 ? Math.round(current * 10) / 10 : Math.round(current))
      if (progress < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [visible, value, decimals])

  const displayNum = decimals > 0 ? count.toFixed(1) : Math.round(count)
  const display = `${prefix}${displayNum}${suffix}`

  return (
    <div
      ref={ref as React.RefObject<HTMLDivElement>}
      className={`flex flex-col items-center gap-2 flex-1 px-6 transition-all duration-700 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-7'}`}
      style={{ transitionDelay: visible ? '0s' : delay }}
    >
      <span className="text-[clamp(34px,3.5vw,52px)] font-black tracking-[-2px] text-accent leading-none">{display}</span>
      <span className="text-[12.5px] text-muted text-center leading-[1.4]">{label}</span>
    </div>
  )
}

export default function StatsStrip() {
  const { lang } = useApp()
  const stats = t[lang].stats

  return (
    <div className="border-t border-white/8 py-10 md:py-[52px] px-5 md:px-12 bg-bg-2">
      <div className="max-w-[1200px] mx-auto">
        {/* Mobile: 2×2 grid */}
        <div className="grid grid-cols-2 gap-8 md:hidden">
          {stats.map((s, i) => (
            <Stat key={s.label} num={s.num} label={s.label} delay={`${i * 0.12}s`} />
          ))}
        </div>
        {/* Desktop: row with dividers */}
        <div className="hidden md:flex items-center justify-center">
          {stats.flatMap((s, i) => [
            <Stat key={s.label} num={s.num} label={s.label} delay={`${i * 0.12}s`} />,
            ...(i < stats.length - 1
              ? [<div key={`divider-${i}`} className="w-px h-[52px] bg-white/8 shrink-0" />]
              : []),
          ])}
        </div>
      </div>
    </div>
  )
}
