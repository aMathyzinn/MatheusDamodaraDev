'use client'

import { useEffect, useState } from 'react'

const NAME = 'Matheus Damodara'
const CHARS = '01#$%&*<>/\\{}[]'

/** Embaralha o nome por ~0,7 s. O texto real fica sempre disponível para leitores de tela e buscadores. */
export function HackerName() {
  const [text, setText] = useState(NAME)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let step = 0
    const timer = setInterval(() => {
      step += 1
      setText(
        [...NAME]
          .map((char, i) => (char === ' ' || i < step ? char : CHARS[Math.floor(Math.random() * CHARS.length)]))
          .join(''),
      )
      if (step >= NAME.length) clearInterval(timer)
    }, 45)
    return () => {
      clearInterval(timer)
      setText(NAME)
    }
  }, [])

  return (
    <>
      <span className="sr-only">{NAME}</span>
      {/* O nome invisível reserva a largura: o resto da linha não se mexe durante o efeito */}
      <span aria-hidden="true" className="relative inline-block whitespace-nowrap">
        <span className="invisible">{NAME}</span>
        <span className="absolute inset-y-0 left-0">{text}</span>
      </span>
    </>
  )
}
