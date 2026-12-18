'use client'

import { useEffect, useState } from 'react'
import { useLead } from './lead-context'
import { WhatsAppLink } from './whatsapp-link'

/** Botão do WhatsApp preso embaixo, só no celular. Some onde já existe um botão igual na tela. */
export function MobileCta() {
  const { whatsappMessage } = useLead()
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const hero = document.getElementById('cta-inicio')
    const contact = document.getElementById('contato')
    if (!hero || !contact) return

    let passedHero = false
    let reachedContact = false
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        const above = entry.boundingClientRect.top < 0
        if (entry.target === hero) passedHero = !entry.isIntersecting && above
        else reachedContact = entry.isIntersecting || above
      }
      setVisible(passedHero && !reachedContact)
    })
    observer.observe(hero)
    observer.observe(contact)
    return () => observer.disconnect()
  }, [])

  return (
    <div className={`mobile-cta md:hidden ${visible ? '' : 'translate-y-full'}`} inert={!visible}>
      <WhatsAppLink origin="barra-celular" message={whatsappMessage} className="btn btn-primary w-full">
        Conversar no WhatsApp
      </WhatsAppLink>
    </div>
  )
}
