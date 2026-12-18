'use client'

import { createContext, useContext, useState, type ReactNode } from 'react'
import { DEFAULT_WHATSAPP_MESSAGE, type ProjectType } from '@/lib/site'

type Lead = { type: ProjectType | null; setType: (type: ProjectType) => void; whatsappMessage: string }

const LeadContext = createContext<Lead | null>(null)

/** Guarda o tipo de projeto escolhido nos cartões para o formulário já abrir preenchido. */
export function LeadProvider({ children }: { children: ReactNode }) {
  const [type, setType] = useState<ProjectType | null>(null)
  const whatsappMessage =
    type && type !== 'Ainda não sei' ? `${DEFAULT_WHATSAPP_MESSAGE} Tenho interesse em: ${type}.` : DEFAULT_WHATSAPP_MESSAGE

  return <LeadContext.Provider value={{ type, setType, whatsappMessage }}>{children}</LeadContext.Provider>
}

export function useLead() {
  const lead = useContext(LeadContext)
  if (!lead) throw new Error('useLead precisa estar dentro de LeadProvider')
  return lead
}
