'use client'

import type { ReactNode } from 'react'
import { ArrowRight, Check, ShoppingBag } from 'lucide-react'
import type { ProjectType } from '@/lib/site'
import { useLead } from './lead-context'

function StoreArt() {
  return (
    <div className="w-72 rounded-t-xl bg-[#f4f5f7] p-4 text-[#15171c]">
      <div className="flex items-center justify-between">
        <span className="text-sm font-bold">Sua loja</span>
        <ShoppingBag className="size-4" />
      </div>
      <div className="mt-3 grid grid-cols-3 gap-2">
        {['bg-[#f2b880]', 'bg-[#8fb8de]', 'bg-[#a5cfa8]'].map((color) => (
          <div key={color}>
            <div className={`h-16 rounded-md ${color}`} />
            <div className="mt-2 h-1.5 w-4/5 rounded bg-black/25" />
            <div className="mt-1 h-1.5 w-1/2 rounded bg-black/15" />
          </div>
        ))}
      </div>
      <div className="mt-4 rounded-md bg-[#15171c] py-2 text-center text-xs font-semibold text-white">Comprar</div>
    </div>
  )
}

function DashboardArt() {
  return (
    <div className="w-72 rounded-t-xl border border-b-0 border-white/15 bg-[#171a22] p-4">
      <p className="text-sm font-bold">Vendas da semana</p>
      <div className="mt-4 flex h-24 items-end gap-2 border-b border-white/15">
        {[38, 55, 46, 70, 62, 88, 100].map((height, i) => (
          <div
            key={i}
            className={`flex-1 rounded-t ${i === 6 ? 'bg-accent' : 'bg-accent/40'}`}
            style={{ height: `${height}%` }}
          />
        ))}
      </div>
      <div className="mt-2 flex gap-2 text-center text-[11px] text-muted-foreground">
        {['S', 'T', 'Q', 'Q', 'S', 'S', 'D'].map((day, i) => (
          <span key={i} className="flex-1">
            {day}
          </span>
        ))}
      </div>
    </div>
  )
}

function AppArt() {
  return (
    <div className="w-44 rounded-t-[1.6rem] border-[5px] border-b-0 border-[#2b2f39] bg-[#f4f5f7] px-3 pt-4 text-[#15171c]">
      <p className="text-sm font-bold">Agenda de hoje</p>
      <div className="mt-2 space-y-2 pb-3">
        {['Corte, 10h', 'Barba, 11h', 'Corte, 14h'].map((item, i) => (
          <div key={item} className="flex items-center gap-2 rounded-lg bg-white p-2 text-xs shadow-sm">
            <span
              className={`grid size-4 place-items-center rounded-full ${i === 0 ? 'bg-emerald-600 text-white' : 'border border-black/25'}`}
            >
              {i === 0 && <Check className="size-3" />}
            </span>
            {item}
          </div>
        ))}
      </div>
    </div>
  )
}

function BotArt() {
  return (
    <div className="w-72 space-y-2 pb-6 text-sm">
      <p className="w-fit rounded-2xl rounded-bl-sm bg-[#2b2f39] px-3 py-2">Oi! Vocês abrem no sábado?</p>
      <p className="ml-auto w-fit max-w-[85%] rounded-2xl rounded-br-sm bg-[#0c5c4b] px-3 py-2 text-white">
        Abrimos sim, das 9h às 14h. Quer marcar um horário?
      </p>
      <p className="text-right text-xs text-muted-foreground">Resposta automática</p>
    </div>
  )
}

const needs: { type: ProjectType; title: string; desc: string; cta: string; art: ReactNode; mobileArt: string }[] = [
  {
    type: 'Site ou loja',
    title: 'Site ou loja',
    desc: 'Para ser encontrado, mostrar o que você faz e vender pela internet, até de madrugada.',
    cta: 'Quero um site',
    art: <StoreArt />,
    mobileArt: 'max-md:scale-[0.62]',
  },
  {
    type: 'Painel de gestão',
    title: 'Painel de gestão',
    desc: 'Também chamado de dashboard: vendas, clientes e estoque em uma tela só, sem planilhas espalhadas.',
    cta: 'Quero um painel',
    art: <DashboardArt />,
    mobileArt: 'max-md:scale-[0.62]',
  },
  {
    type: 'Aplicativo',
    title: 'Aplicativo',
    desc: 'No celular ou no computador, para o seu cliente ou a sua equipe resolver tudo em poucos toques.',
    cta: 'Quero um aplicativo',
    art: <AppArt />,
    mobileArt: 'max-md:scale-[0.56]',
  },
  {
    type: 'Automação ou bot',
    title: 'Automação e bots',
    desc: 'Respostas, avisos e tarefas repetidas passam a acontecer sozinhas enquanto você trabalha.',
    cta: 'Quero automatizar',
    art: <BotArt />,
    mobileArt: 'max-md:scale-[0.62]',
  },
]

export function Needs() {
  const { setType } = useLead()

  return (
    <section id="servicos" className="site-section">
      <div className="site-container">
        <h2 className="section-title">Do que você precisa?</h2>
        <p className="section-lead">
          Escolha o que mais parece com a sua ideia. Se não souber o nome, tudo bem: a gente descobre conversando.
        </p>

        <div className="mt-8 grid gap-3 md:mt-12 md:grid-cols-2 md:gap-5">
          {needs.map((need) => (
            <article
              key={need.type}
              className="reveal tappable relative flex overflow-hidden rounded-2xl border border-white/10 bg-card md:flex-col"
            >
              <div
                className="relative w-[7.25rem] shrink-0 overflow-hidden bg-gradient-to-b from-accent/5 to-accent/20 md:flex md:h-52 md:w-auto md:items-end md:justify-center md:px-4"
                aria-hidden="true"
              >
                <div className={`max-md:absolute max-md:bottom-0 max-md:left-3 max-md:origin-bottom-left ${need.mobileArt}`}>
                  {need.art}
                </div>
              </div>
              <div className="flex min-w-0 grow flex-col items-start px-4 pt-4 pb-2 md:p-8">
                <h3 className="text-subheading">{need.title}</h3>
                <p className="mt-1 text-muted-foreground max-md:text-small md:mt-2 md:mb-5">{need.desc}</p>
                <a
                  href="#contato"
                  onClick={() => setType(need.type)}
                  className="link-arrow mt-auto max-md:text-small max-md:after:absolute max-md:after:inset-0"
                >
                  {need.cta} <ArrowRight className="size-5" aria-hidden="true" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
