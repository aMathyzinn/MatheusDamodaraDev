'use client'

import { createContext, useContext, useState, type ReactNode } from 'react'
import type { ProjectType } from '@/lib/site'

type Lead = { type: ProjectType | null; setType: (type: ProjectType) => void }

const LeadContext = createContext<Lead | null>(null)

/** Guarda o tipo de projeto escolhido nos cartões para o formulário já abrir preenchido. */
export function LeadProvider({ children }: { children: ReactNode }) {
  const [type, setType] = useState<ProjectType | null>(null)
  return <LeadContext.Provider value={{ type, setType }}>{children}</LeadContext.Provider>
}

export function useLead() {
  const lead = useContext(LeadContext)
  if (!lead) throw new Error('useLead precisa estar dentro de LeadProvider')
  return lead
}
