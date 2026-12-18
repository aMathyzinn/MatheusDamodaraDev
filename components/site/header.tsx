'use client'

import { useEffect, useState } from 'react'
import Image from 'next/image'
import { Menu, X } from 'lucide-react'
import { navLinks, WHATSAPP_DISPLAY } from '@/lib/site'
import { WhatsAppLink } from './whatsapp-link'

export function Header() {
  const [open, setOpen] = useState(false)
  const close = () => setOpen(false)

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-background/90 backdrop-blur-lg">
      <div className="site-container flex h-16 items-center justify-between gap-3">
        <a href="#inicio" className="flex min-h-11 items-center gap-3 font-semibold wide" onClick={close}>
          <Image src="/logo.png" alt="" width={32} height={32} className="object-contain" />
          <span>Matheus Damodara</span>
        </a>

        <nav aria-label="Principal" className="hidden items-center gap-8 lg:flex">
          {navLinks.slice(0, 3).map((link) => (
            <a key={link.href} href={link.href} className="inline-flex min-h-11 items-center text-small text-muted-foreground hover:text-foreground">
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a href="#contato" className="btn btn-light btn-small max-md:hidden" onClick={close}>
            Pedir orçamento
          </a>
          <button
            type="button"
            className="grid size-11 place-items-center rounded-lg lg:hidden"
            aria-expanded={open}
            aria-controls="menu-celular"
            aria-label={open ? 'Fechar menu' : 'Abrir menu'}
            onClick={() => setOpen(!open)}
          >
            {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          </button>
        </div>
      </div>

      <nav id="menu-celular" aria-label="Menu" hidden={!open} className="absolute inset-x-0 top-full h-[calc(100dvh-4rem)] overflow-y-auto bg-background lg:hidden">
        <div className="site-container flex min-h-full flex-col pt-4 pb-[max(1.5rem,env(safe-area-inset-bottom))]">
          {navLinks.map((link) => (
            <a key={link.href} href={link.href} className="wide border-b border-white/10 py-5 text-heading" onClick={close}>
              {link.label}
            </a>
          ))}
          <div className="mt-auto pt-8">
            <WhatsAppLink origin="menu-celular" className="btn btn-primary w-full">Conversar no WhatsApp</WhatsAppLink>
            <p className="mt-3 text-center text-small tabular-nums text-muted-foreground">{WHATSAPP_DISPLAY}</p>
          </div>
        </div>
      </nav>
    </header>
  )
}
