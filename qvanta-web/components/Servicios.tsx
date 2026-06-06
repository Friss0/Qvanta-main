'use client'
import { useReveal } from '@/hooks/useReveal'
import { useApp } from '@/context/AppContext'
import { t } from '@/i18n/translations'

const ICONS = [
  <svg key="web" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8M12 17v4"/>
  </svg>,
  <svg key="ecom" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/>
  </svg>,
  <svg key="sys" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/>
  </svg>,
  <svg key="strat" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/>
  </svg>,
]

const MOCKUPS = [
  // 0 — Web / Landing page
  <svg key="web" viewBox="0 0 180 130" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="1" y="1" width="178" height="128" rx="5" stroke="rgba(177,251,31,0.2)" strokeWidth="0.8"/>
    {/* Browser chrome */}
    <rect x="1" y="1" width="178" height="15" rx="5" fill="rgba(177,251,31,0.07)"/>
    <circle cx="10" cy="8.5" r="2.3" fill="rgba(177,251,31,0.25)"/>
    <circle cx="18" cy="8.5" r="2.3" fill="rgba(177,251,31,0.12)"/>
    <circle cx="26" cy="8.5" r="2.3" fill="rgba(177,251,31,0.12)"/>
    <rect x="38" y="4.5" width="72" height="8" rx="2" fill="rgba(177,251,31,0.05)" stroke="rgba(177,251,31,0.18)" strokeWidth="0.6"/>
    {/* Navbar */}
    <rect x="1" y="16" width="178" height="12" fill="rgba(177,251,31,0.04)"/>
    <rect x="7" y="19.5" width="20" height="4.5" rx="1.5" fill="rgba(177,251,31,0.3)"/>
    <rect x="108" y="20" width="13" height="3" rx="1" fill="rgba(177,251,31,0.12)"/>
    <rect x="124" y="20" width="13" height="3" rx="1" fill="rgba(177,251,31,0.12)"/>
    <rect x="140" y="20" width="13" height="3" rx="1" fill="rgba(177,251,31,0.12)"/>
    <rect x="156" y="19" width="18" height="6" rx="2.5" fill="rgba(177,251,31,0.22)" stroke="rgba(177,251,31,0.35)" strokeWidth="0.7"/>
    {/* Hero */}
    <rect x="1" y="28" width="178" height="46" fill="rgba(177,251,31,0.025)"/>
    <rect x="30" y="34" width="118" height="8" rx="2" fill="rgba(177,251,31,0.22)"/>
    <rect x="44" y="45" width="90" height="4" rx="1" fill="rgba(177,251,31,0.1)"/>
    <rect x="54" y="52" width="70" height="4" rx="1" fill="rgba(177,251,31,0.07)"/>
    <rect x="62" y="61" width="54" height="9" rx="3.5" fill="rgba(177,251,31,0.2)" stroke="rgba(177,251,31,0.38)" strokeWidth="0.8"/>
    {/* 3-column cards */}
    <rect x="4" y="78" width="52" height="32" rx="3" fill="rgba(177,251,31,0.04)" stroke="rgba(177,251,31,0.15)" strokeWidth="0.6"/>
    <rect x="64" y="78" width="52" height="32" rx="3" fill="rgba(177,251,31,0.04)" stroke="rgba(177,251,31,0.15)" strokeWidth="0.6"/>
    <rect x="124" y="78" width="52" height="32" rx="3" fill="rgba(177,251,31,0.04)" stroke="rgba(177,251,31,0.15)" strokeWidth="0.6"/>
    <rect x="10" y="84" width="32" height="3" rx="1" fill="rgba(177,251,31,0.18)"/>
    <rect x="10" y="90" width="24" height="2.5" rx="1" fill="rgba(177,251,31,0.09)"/>
    <rect x="70" y="84" width="32" height="3" rx="1" fill="rgba(177,251,31,0.18)"/>
    <rect x="70" y="90" width="24" height="2.5" rx="1" fill="rgba(177,251,31,0.09)"/>
    <rect x="130" y="84" width="32" height="3" rx="1" fill="rgba(177,251,31,0.18)"/>
    <rect x="130" y="90" width="24" height="2.5" rx="1" fill="rgba(177,251,31,0.09)"/>
    {/* Footer */}
    <rect x="1" y="112" width="178" height="17" fill="rgba(177,251,31,0.03)" stroke="rgba(177,251,31,0.08)" strokeWidth="0.6"/>
    <rect x="8" y="118" width="28" height="3" rx="1" fill="rgba(177,251,31,0.12)"/>
    <rect x="112" y="118" width="14" height="3" rx="1" fill="rgba(177,251,31,0.08)"/>
    <rect x="130" y="118" width="14" height="3" rx="1" fill="rgba(177,251,31,0.08)"/>
    <rect x="148" y="118" width="14" height="3" rx="1" fill="rgba(177,251,31,0.08)"/>
  </svg>,

  // 1 — E-commerce
  <svg key="ecom" viewBox="0 0 180 130" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="1" y="1" width="178" height="128" rx="5" stroke="rgba(177,251,31,0.2)" strokeWidth="0.8"/>
    {/* Browser chrome */}
    <rect x="1" y="1" width="178" height="15" rx="5" fill="rgba(177,251,31,0.07)"/>
    <circle cx="10" cy="8.5" r="2.3" fill="rgba(177,251,31,0.25)"/>
    <circle cx="18" cy="8.5" r="2.3" fill="rgba(177,251,31,0.12)"/>
    <circle cx="26" cy="8.5" r="2.3" fill="rgba(177,251,31,0.12)"/>
    {/* Top bar: logo + search + cart */}
    <rect x="1" y="16" width="178" height="14" fill="rgba(177,251,31,0.04)"/>
    <rect x="6" y="19" width="20" height="5.5" rx="1.5" fill="rgba(177,251,31,0.28)"/>
    <rect x="36" y="19.5" width="96" height="5" rx="1.5" fill="rgba(177,251,31,0.06)" stroke="rgba(177,251,31,0.22)" strokeWidth="0.6"/>
    {/* Cart */}
    <path d="M146 19.5 L148 19.5 L152 24.5 L162 24.5 L164 19.5" stroke="rgba(177,251,31,0.45)" strokeWidth="0.9" strokeLinecap="round"/>
    <circle cx="153" cy="26" r="1.2" fill="rgba(177,251,31,0.4)"/>
    <circle cx="161" cy="26" r="1.2" fill="rgba(177,251,31,0.4)"/>
    <circle cx="165" cy="18" r="3.5" fill="rgba(177,251,31,0.55)"/>
    {/* Category tabs */}
    <rect x="1" y="30" width="178" height="9" fill="rgba(177,251,31,0.02)"/>
    <rect x="6" y="32.5" width="22" height="4" rx="1.5" fill="rgba(177,251,31,0.2)"/>
    <rect x="32" y="32.5" width="22" height="4" rx="1.5" fill="rgba(177,251,31,0.08)"/>
    <rect x="58" y="32.5" width="22" height="4" rx="1.5" fill="rgba(177,251,31,0.08)"/>
    <rect x="84" y="32.5" width="22" height="4" rx="1.5" fill="rgba(177,251,31,0.08)"/>
    {/* Product grid row 1 */}
    <rect x="4" y="43" width="53" height="38" rx="2.5" fill="rgba(177,251,31,0.05)" stroke="rgba(177,251,31,0.15)" strokeWidth="0.6"/>
    <rect x="6" y="45" width="49" height="22" rx="1.5" fill="rgba(177,251,31,0.08)"/>
    <rect x="8" y="70" width="26" height="3" rx="1" fill="rgba(177,251,31,0.2)"/>
    <rect x="8" y="75" width="16" height="3" rx="1" fill="rgba(177,251,31,0.4)"/>

    <rect x="63" y="43" width="54" height="38" rx="2.5" fill="rgba(177,251,31,0.05)" stroke="rgba(177,251,31,0.15)" strokeWidth="0.6"/>
    <rect x="65" y="45" width="50" height="22" rx="1.5" fill="rgba(177,251,31,0.08)"/>
    <rect x="67" y="70" width="26" height="3" rx="1" fill="rgba(177,251,31,0.2)"/>
    <rect x="67" y="75" width="16" height="3" rx="1" fill="rgba(177,251,31,0.4)"/>

    <rect x="123" y="43" width="53" height="38" rx="2.5" fill="rgba(177,251,31,0.05)" stroke="rgba(177,251,31,0.15)" strokeWidth="0.6"/>
    <rect x="125" y="45" width="49" height="22" rx="1.5" fill="rgba(177,251,31,0.08)"/>
    <rect x="127" y="70" width="26" height="3" rx="1" fill="rgba(177,251,31,0.2)"/>
    <rect x="127" y="75" width="16" height="3" rx="1" fill="rgba(177,251,31,0.4)"/>
    {/* Product grid row 2 (partial, fades into bottom) */}
    <rect x="4" y="85" width="53" height="38" rx="2.5" fill="rgba(177,251,31,0.03)" stroke="rgba(177,251,31,0.08)" strokeWidth="0.6"/>
    <rect x="6" y="87" width="49" height="22" rx="1.5" fill="rgba(177,251,31,0.04)"/>
    <rect x="63" y="85" width="54" height="38" rx="2.5" fill="rgba(177,251,31,0.03)" stroke="rgba(177,251,31,0.08)" strokeWidth="0.6"/>
    <rect x="65" y="87" width="50" height="22" rx="1.5" fill="rgba(177,251,31,0.04)"/>
    <rect x="123" y="85" width="53" height="38" rx="2.5" fill="rgba(177,251,31,0.03)" stroke="rgba(177,251,31,0.08)" strokeWidth="0.6"/>
    <rect x="125" y="87" width="49" height="22" rx="1.5" fill="rgba(177,251,31,0.04)"/>
  </svg>,

  // 2 — Sistemas (code editor)
  <svg key="sys" viewBox="0 0 180 130" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="1" y="1" width="178" height="128" rx="5" stroke="rgba(177,251,31,0.2)" strokeWidth="0.8"/>
    {/* Window chrome */}
    <rect x="1" y="1" width="178" height="14" rx="5" fill="rgba(177,251,31,0.07)"/>
    <circle cx="10" cy="8" r="2.3" fill="rgba(177,251,31,0.25)"/>
    <circle cx="18" cy="8" r="2.3" fill="rgba(177,251,31,0.12)"/>
    <circle cx="26" cy="8" r="2.3" fill="rgba(177,251,31,0.12)"/>
    <rect x="65" y="5" width="50" height="6" rx="1.5" fill="rgba(177,251,31,0.07)" stroke="rgba(177,251,31,0.15)" strokeWidth="0.5"/>
    {/* File tree sidebar */}
    <rect x="1" y="15" width="38" height="114" fill="rgba(177,251,31,0.03)" stroke="rgba(177,251,31,0.1)" strokeWidth="0.5"/>
    <rect x="5" y="20" width="28" height="2.5" rx="1" fill="rgba(177,251,31,0.22)"/>
    <rect x="8" y="26" width="24" height="2" rx="1" fill="rgba(177,251,31,0.1)"/>
    <rect x="11" y="31" width="20" height="2" rx="1" fill="rgba(177,251,31,0.18)"/>
    <rect x="11" y="36" width="18" height="2" rx="1" fill="rgba(177,251,31,0.1)"/>
    <rect x="11" y="41" width="22" height="2" rx="1" fill="rgba(177,251,31,0.1)"/>
    <rect x="8" y="47" width="24" height="2" rx="1" fill="rgba(177,251,31,0.1)"/>
    <rect x="11" y="52" width="16" height="2" rx="1" fill="rgba(177,251,31,0.08)"/>
    <rect x="8" y="58" width="22" height="2" rx="1" fill="rgba(177,251,31,0.1)"/>
    {/* Code editor area — line numbers */}
    <rect x="40" y="16" width="8" height="2" rx="0.5" fill="rgba(177,251,31,0.18)"/>
    <rect x="40" y="22" width="8" height="2" rx="0.5" fill="rgba(177,251,31,0.12)"/>
    <rect x="40" y="28" width="8" height="2" rx="0.5" fill="rgba(177,251,31,0.12)"/>
    <rect x="40" y="34" width="8" height="2" rx="0.5" fill="rgba(177,251,31,0.12)"/>
    <rect x="40" y="40" width="8" height="2" rx="0.5" fill="rgba(177,251,31,0.12)"/>
    <rect x="40" y="46" width="8" height="2" rx="0.5" fill="rgba(177,251,31,0.12)"/>
    <rect x="40" y="52" width="8" height="2" rx="0.5" fill="rgba(177,251,31,0.12)"/>
    <rect x="40" y="58" width="8" height="2" rx="0.5" fill="rgba(177,251,31,0.12)"/>
    {/* Code lines — varied widths mimicking syntax */}
    <rect x="52" y="16" width="20" height="2.5" rx="0.8" fill="rgba(177,251,31,0.38)"/>
    <rect x="75" y="16" width="16" height="2.5" rx="0.8" fill="rgba(177,251,31,0.6)"/>
    <rect x="94" y="16" width="8" height="2.5" rx="0.8" fill="rgba(177,251,31,0.25)"/>
    <rect x="105" y="16" width="24" height="2.5" rx="0.8" fill="rgba(177,251,31,0.18)"/>

    <rect x="52" y="22" width="10" height="2.5" rx="0.8" fill="rgba(177,251,31,0.3)"/>
    <rect x="65" y="22" width="36" height="2.5" rx="0.8" fill="rgba(177,251,31,0.16)"/>
    <rect x="104" y="22" width="12" height="2.5" rx="0.8" fill="rgba(177,251,31,0.35)"/>

    <rect x="56" y="28" width="14" height="2.5" rx="0.8" fill="rgba(177,251,31,0.48)"/>
    <rect x="73" y="28" width="28" height="2.5" rx="0.8" fill="rgba(177,251,31,0.18)"/>
    <rect x="104" y="28" width="18" height="2.5" rx="0.8" fill="rgba(177,251,31,0.14)"/>

    <rect x="56" y="34" width="44" height="2.5" rx="0.8" fill="rgba(177,251,31,0.14)"/>

    <rect x="56" y="40" width="22" height="2.5" rx="0.8" fill="rgba(177,251,31,0.32)"/>
    <rect x="81" y="40" width="38" height="2.5" rx="0.8" fill="rgba(177,251,31,0.16)"/>

    <rect x="52" y="46" width="10" height="2.5" rx="0.8" fill="rgba(177,251,31,0.3)"/>
    <rect x="65" y="46" width="18" height="2.5" rx="0.8" fill="rgba(177,251,31,0.18)"/>

    {/* Cursor */}
    <rect x="52" y="52" width="1.8" height="9" rx="0.5" fill="rgba(177,251,31,0.75)"/>

    {/* Terminal panel */}
    <rect x="40" y="73" width="138" height="54" fill="rgba(177,251,31,0.03)" stroke="rgba(177,251,31,0.12)" strokeWidth="0.6"/>
    <rect x="40" y="73" width="138" height="10" fill="rgba(177,251,31,0.06)"/>
    <rect x="46" y="76.5" width="20" height="3" rx="1" fill="rgba(177,251,31,0.22)"/>
    <rect x="70" y="76.5" width="20" height="3" rx="1" fill="rgba(177,251,31,0.1)"/>
    <rect x="94" y="76.5" width="20" height="3" rx="1" fill="rgba(177,251,31,0.1)"/>
    {/* Terminal output lines */}
    <rect x="46" y="88" width="8" height="2" rx="0.5" fill="rgba(177,251,31,0.45)"/>
    <rect x="57" y="88" width="55" height="2" rx="0.5" fill="rgba(177,251,31,0.14)"/>
    <rect x="46" y="94" width="8" height="2" rx="0.5" fill="rgba(177,251,31,0.45)"/>
    <rect x="57" y="94" width="38" height="2" rx="0.5" fill="rgba(177,251,31,0.14)"/>
    <rect x="46" y="100" width="8" height="2" rx="0.5" fill="rgba(177,251,31,0.7)"/>
    <rect x="57" y="98.5" width="2" height="8" rx="0.5" fill="rgba(177,251,31,0.6)"/>
    <rect x="46" y="110" width="60" height="2" rx="0.5" fill="rgba(177,251,31,0.08)"/>
    <rect x="46" y="116" width="40" height="2" rx="0.5" fill="rgba(177,251,31,0.08)"/>
  </svg>,

  // 3 — Estrategia (radar + KPIs)
  <svg key="strat" viewBox="0 0 180 130" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="1" y="1" width="178" height="128" rx="5" stroke="rgba(177,251,31,0.18)" strokeWidth="0.8"/>
    {/* Header bar */}
    <rect x="1" y="1" width="178" height="14" rx="5" fill="rgba(177,251,31,0.05)"/>
    <rect x="7" y="5" width="32" height="4" rx="1.5" fill="rgba(177,251,31,0.22)"/>
    <rect x="130" y="5" width="18" height="4" rx="1.5" fill="rgba(177,251,31,0.1)"/>
    <rect x="152" y="5" width="18" height="4" rx="1.5" fill="rgba(177,251,31,0.18)"/>
    {/* Radar chart (left) */}
    <circle cx="62" cy="74" r="44" stroke="rgba(177,251,31,0.07)" strokeWidth="0.6"/>
    <circle cx="62" cy="74" r="32" stroke="rgba(177,251,31,0.07)" strokeWidth="0.6"/>
    <circle cx="62" cy="74" r="20" stroke="rgba(177,251,31,0.07)" strokeWidth="0.6"/>
    <circle cx="62" cy="74" r="8" stroke="rgba(177,251,31,0.1)" strokeWidth="0.6"/>
    {/* 6 spokes */}
    <line x1="62" y1="30" x2="62" y2="118" stroke="rgba(177,251,31,0.09)" strokeWidth="0.5"/>
    <line x1="24" y1="52" x2="100" y2="96" stroke="rgba(177,251,31,0.09)" strokeWidth="0.5"/>
    <line x1="24" y1="96" x2="100" y2="52" stroke="rgba(177,251,31,0.09)" strokeWidth="0.5"/>
    {/* Data polygon */}
    <polygon points="62,36 96,56 88,104 36,104 28,56" fill="rgba(177,251,31,0.09)" stroke="rgba(177,251,31,0.45)" strokeWidth="1.2"/>
    <circle cx="62" cy="36" r="2.8" fill="rgba(177,251,31,0.7)"/>
    <circle cx="96" cy="56" r="2.8" fill="rgba(177,251,31,0.7)"/>
    <circle cx="88" cy="104" r="2.8" fill="rgba(177,251,31,0.7)"/>
    <circle cx="36" cy="104" r="2.8" fill="rgba(177,251,31,0.7)"/>
    <circle cx="28" cy="56" r="2.8" fill="rgba(177,251,31,0.7)"/>
    {/* Axis labels */}
    <rect x="52" y="20" width="20" height="3" rx="1" fill="rgba(177,251,31,0.2)"/>
    <rect x="100" y="53" width="18" height="3" rx="1" fill="rgba(177,251,31,0.15)"/>
    <rect x="90" y="108" width="18" height="3" rx="1" fill="rgba(177,251,31,0.15)"/>
    <rect x="22" y="108" width="18" height="3" rx="1" fill="rgba(177,251,31,0.15)"/>
    <rect x="6" y="53" width="18" height="3" rx="1" fill="rgba(177,251,31,0.15)"/>
    {/* Divider */}
    <line x1="120" y1="18" x2="120" y2="120" stroke="rgba(177,251,31,0.08)" strokeWidth="0.6"/>
    {/* KPI cards (right) */}
    <rect x="124" y="18" width="50" height="20" rx="3" fill="rgba(177,251,31,0.05)" stroke="rgba(177,251,31,0.15)" strokeWidth="0.6"/>
    <rect x="129" y="22" width="16" height="2.5" rx="1" fill="rgba(177,251,31,0.15)"/>
    <rect x="129" y="27.5" width="28" height="5" rx="1.5" fill="rgba(177,251,31,0.38)"/>

    <rect x="124" y="42" width="50" height="20" rx="3" fill="rgba(177,251,31,0.05)" stroke="rgba(177,251,31,0.15)" strokeWidth="0.6"/>
    <rect x="129" y="46" width="16" height="2.5" rx="1" fill="rgba(177,251,31,0.15)"/>
    <rect x="129" y="51.5" width="22" height="5" rx="1.5" fill="rgba(177,251,31,0.28)"/>

    <rect x="124" y="66" width="50" height="20" rx="3" fill="rgba(177,251,31,0.05)" stroke="rgba(177,251,31,0.15)" strokeWidth="0.6"/>
    <rect x="129" y="70" width="16" height="2.5" rx="1" fill="rgba(177,251,31,0.15)"/>
    <rect x="129" y="75.5" width="32" height="5" rx="1.5" fill="rgba(177,251,31,0.22)"/>

    {/* Growth chart */}
    <rect x="124" y="90" width="50" height="34" rx="3" fill="rgba(177,251,31,0.04)" stroke="rgba(177,251,31,0.12)" strokeWidth="0.6"/>
    <line x1="128" y1="97" x2="170" y2="97" stroke="rgba(177,251,31,0.06)" strokeWidth="0.5"/>
    <line x1="128" y1="104" x2="170" y2="104" stroke="rgba(177,251,31,0.06)" strokeWidth="0.5"/>
    <line x1="128" y1="111" x2="170" y2="111" stroke="rgba(177,251,31,0.06)" strokeWidth="0.5"/>
    <polyline points="128,118 135,112 141,106 147,100 153,95 160,90 170,86" stroke="rgba(177,251,31,0.6)" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
    <polygon points="128,118 135,112 141,106 147,100 153,95 160,90 170,86 170,118" fill="rgba(177,251,31,0.07)"/>
    <circle cx="170" cy="86" r="2.5" fill="rgba(177,251,31,0.85)"/>
  </svg>,
]

function ServiceCard({ index, title, desc, delay }: { index: number; title: string; desc: string; delay: string }) {
  const { ref, visible } = useReveal()
  return (
    <div
      ref={ref as React.RefObject<HTMLDivElement>}
      className={`group relative bg-bg-2 border border-white/8 rounded-2xl p-8 overflow-hidden hover:border-accent/30 transition-all duration-700 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-7'}`}
      style={{ transitionDelay: visible ? '0s' : delay }}
    >
      <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
        style={{ background: 'radial-gradient(ellipse 80% 60% at 50% 0%, rgba(196,255,61,0.05) 0%, transparent 70%)' }}
      />

      {/* Wireframe mockup */}
      <div className="absolute bottom-0 right-0 w-[75%] h-[75%] opacity-0 group-hover:opacity-60 translate-y-3 group-hover:translate-y-0 transition-all duration-500 ease-out pointer-events-none">
        {MOCKUPS[index]}
      </div>

      <div className="relative z-[1]">
        <div className="flex items-start justify-between mb-5">
          <div className="w-10 h-10 rounded-xl bg-accent/10 border border-accent/20 flex items-center justify-center text-accent group-hover:bg-accent/15 transition-colors">
            {ICONS[index]}
          </div>
          <span className="text-[11px] font-bold text-accent/40 tracking-[1px]">0{index + 1}</span>
        </div>
        <h3 className="text-[18px] font-bold tracking-[-0.3px] mb-2.5 text-fg">{title}</h3>
        <p className="text-muted text-sm leading-[1.7]">{desc}</p>
      </div>
    </div>
  )
}

export default function Servicios() {
  const { ref, visible } = useReveal()
  const { lang } = useApp()
  const tr = t[lang].services

  return (
    <section id="servicios" className="px-5 md:px-12 py-16 md:py-[100px] border-t border-white/8 relative overflow-hidden">
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ backgroundImage: 'radial-gradient(rgba(196,255,61,0.055) 1px, transparent 1px)', backgroundSize: '28px 28px' }}
      />
      <div className="max-w-[1200px] mx-auto relative z-[1]">
        <div
          ref={ref as React.RefObject<HTMLDivElement>}
          className={`text-center mb-12 transition-all duration-700 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-7'}`}
        >
          <p className="text-[10.5px] font-bold tracking-[2px] uppercase text-accent mb-[14px]">{tr.eyebrow}</p>
          <h2 className="text-[clamp(28px,3.2vw,44px)] font-extrabold tracking-[-1.5px] leading-[1.1] mb-4">{tr.title}</h2>
          <p className="text-muted text-[15.5px] leading-[1.7] max-w-[520px] mx-auto">{tr.sub}</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {tr.items.map((s, i) => (
            <ServiceCard key={i} index={i} title={s.title} desc={s.desc} delay={`${i * 0.1}s`} />
          ))}
        </div>
      </div>
    </section>
  )
}
