'use client'

import { useState } from 'react'

/** No celular mostra só o trecho forte, com "Ler completo". A partir de 768 px, a citação inteira. */
export function Quote({ before, strong, after }: { before: string; strong: string; after: string }) {
  const [open, setOpen] = useState(false)
  const rest = open ? '' : 'max-md:hidden'

  return (
    <>
      <blockquote className="mt-5 -indent-[0.45em] text-muted-foreground md:mt-6">
        “<span className={rest}>{before}</span>
        {!open && <span className="md:hidden">…</span>}
        <strong className="font-semibold text-foreground">{strong}</strong>
        <span className={rest}>{after}</span>
        {!open && <span className="md:hidden">…</span>}”
      </blockquote>
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen(!open)}
        className="min-h-11 text-small underline underline-offset-4 md:hidden"
      >
        {open ? 'Ler menos' : 'Ler completo'}
      </button>
    </>
  )
}
