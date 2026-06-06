'use client'
import { useState } from 'react'
import { useReveal } from '@/hooks/useReveal'
import { useApp } from '@/context/AppContext'
import { t } from '@/i18n/translations'

const techs = [
  { name: 'React',       slug: 'react',             lightColor: '61DAFB', darkColor: '61DAFB' },
  { name: 'Python',      slug: 'python',             lightColor: '3776AB', darkColor: '3776AB' },
  { name: 'AWS',         slug: 'amazonaws',          lightColor: 'FF9900', darkColor: 'FF9900', useIconify: true },
  { name: 'Kubernetes',  slug: 'kubernetes',         lightColor: '326CE5', darkColor: '326CE5' },
  { name: 'TypeScript',  slug: 'typescript',         lightColor: '3178C6', darkColor: '3178C6' },
  { name: 'GraphQL',     slug: 'graphql',            lightColor: 'E10098', darkColor: 'E10098' },
  { name: 'Next.js',     slug: 'nextdotjs',          lightColor: '000000', darkColor: 'ffffff' },
  { name: 'TensorFlow',  slug: 'tensorflow',         lightColor: 'FF6F00', darkColor: 'FF6F00' },
  { name: 'Java',        slug: 'openjdk',            lightColor: '000000', darkColor: 'ffffff' },
  { name: 'MySQL',       slug: 'mysql',              lightColor: '4479A1', darkColor: '4479A1' },
  { name: 'C#',          slug: 'csharp',             lightColor: '512BD4', darkColor: 'A179DC', customSrc: 'https://api.iconify.design/skill-icons/cs.svg' },
  { name: '.NET',        slug: 'dotnet',             lightColor: '512BD4', darkColor: '512BD4' },
  { name: 'Swift',       slug: 'swift',              lightColor: 'F05138', darkColor: 'F05138' },
  { name: 'JavaScript',  slug: 'javascript',         lightColor: 'F7DF1E', darkColor: 'F7DF1E' },
  { name: 'Apache',      slug: 'apache',             lightColor: 'D22128', darkColor: 'D22128' },
]

function getImgSrc(tech: typeof techs[0], isDark: boolean) {
  if (tech.customSrc) return tech.customSrc
  const color = isDark ? tech.darkColor : tech.lightColor
  if (tech.useIconify)
    return `https://api.iconify.design/simple-icons/${tech.slug}.svg?color=%23${color}`
  return `https://cdn.simpleicons.org/${tech.slug}/${color}`
}

export default function Tecnologias() {
  const { ref, visible } = useReveal()
  const { lang } = useApp()
  const tr = t[lang].tech
  const [hovered, setHovered] = useState<string | null>(null)

  return (
    <section id="tecnologias" className="px-5 md:px-12 py-16 md:py-[120px] border-t border-white/8">
      <div className="max-w-[1200px] mx-auto">
        <div
          ref={ref as React.RefObject<HTMLDivElement>}
          className={`text-center mb-4 transition-all duration-700 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-7'}`}
        >
          <p className="text-[10.5px] font-bold tracking-[2px] uppercase text-accent mb-[14px]">{tr.eyebrow}</p>
          <h2 className="text-[clamp(28px,3.2vw,44px)] font-extrabold tracking-[-1.5px] leading-[1.1] mb-3">{tr.title}</h2>
          <p className="text-muted text-[15px] leading-[1.7]">{tr.sub}</p>
        </div>

        <div className="h-10 flex items-center justify-center mb-8">
          <span
            className="text-[15px] font-bold text-fg tracking-wide transition-all duration-200"
            style={{ opacity: hovered ? 1 : 0, transform: hovered ? 'translateY(0)' : 'translateY(6px)' }}
          >
            {hovered ?? ''}
          </span>
        </div>

        <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-3">
          {techs.map((tech, i) => (
            <div
              key={tech.name}
              onMouseEnter={() => setHovered(tech.name)}
              onMouseLeave={() => setHovered(null)}
              onTouchStart={() => setHovered(hovered === tech.name ? null : tech.name)}
              className="border border-white/8 rounded-2xl p-6 flex items-center justify-center bg-bg-2 hover:border-accent/50 cursor-pointer transition-all duration-200 hover:-translate-y-1"
              style={{
                opacity: visible ? 1 : 0,
                transform: visible ? (hovered === tech.name ? 'translateY(-4px)' : 'none') : 'translateY(20px)',
                transition: `opacity 0.5s ease ${i * 35}ms, transform 0.2s ease, border-color 0.2s ease`,
                boxShadow: hovered === tech.name ? `0 0 0 1px rgba(177,251,31,0.3)` : 'none',
              }}
            >
              <img
                src={getImgSrc(tech, true)}
                alt={tech.name}
                width={42}
                height={42}
                className="w-[42px] h-[42px] object-contain"
                draggable={false}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
