'use client'

import { useRef, useState, type ReactNode } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'

/**
 * Fileira que passa com o dedo no celular (rolagem nativa) e vira a grade de `className` a partir de 768 px.
 * As setas existem para quem não percebe que dá para arrastar.
 */
export function SwipeRow({
  label,
  count,
  className = '',
  children,
}: {
  label: string
  count: number
  className?: string
  children: ReactNode
}) {
  const track = useRef<HTMLDivElement>(null)
  const [index, setIndex] = useState(0)

  const onScroll = () => {
    const el = track.current
    if (!el) return
    const max = el.scrollWidth - el.clientWidth
    if (max > 0) setIndex(Math.round((el.scrollLeft / max) * (count - 1)))
  }

  const go = (step: number) => {
    const el = track.current
    if (!el) return
    const target = Math.min(count - 1, Math.max(0, index + step))
    const max = el.scrollWidth - el.clientWidth
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    el.scrollTo({ left: (max * target) / (count - 1), behavior: reduced ? 'instant' : 'smooth' })
  }

  const arrow = 'grid size-11 place-items-center rounded-full border border-white/25 disabled:opacity-30'

  return (
    <div role="group" aria-label={label}>
      <div ref={track} onScroll={onScroll} className={`swipe ${className}`}>
        {children}
      </div>
      <div className="mt-4 flex items-center justify-between md:hidden">
        <p className="text-small tabular-nums text-muted-foreground" aria-live="polite">
          {index + 1} de {count}
        </p>
        <div className="flex gap-2">
          <button type="button" className={arrow} aria-label="Anterior" disabled={index === 0} onClick={() => go(-1)}>
            <ChevronLeft className="size-5" aria-hidden="true" />
          </button>
          <button type="button" className={arrow} aria-label="Próximo" disabled={index === count - 1} onClick={() => go(1)}>
            <ChevronRight className="size-5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  )
}
