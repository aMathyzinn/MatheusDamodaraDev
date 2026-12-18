'use client'

import { useState, type CSSProperties } from 'react'
import Image from 'next/image'
import { ArrowUpRight, Check } from 'lucide-react'
import { spotlight } from '@/lib/site'
import { PhoneFrame } from './frames'
import { useLead } from './lead-context'
import { TechnicalDetails } from './technical-details'

const image = (kind: 'garrafa' | 'celular', color: string) => `/images/cases/bilha/${kind}-${color}.webp`

/** Projeto principal: painel claro no meio da página escura, que muda de cor junto com o produto. */
export function Spotlight() {
  const { setType } = useLead()
  const [active, setActive] = useState(0)
  const color = spotlight.colors[active]

  // O painel troca as cores de texto do site pelas da marca do projeto
  const palette = {
    '--foreground': color.ink,
    '--muted-foreground': `color-mix(in srgb, ${color.ink} 88%, ${color.light})`,
    backgroundColor: color.light,
  } as CSSProperties

  return (
    <article
      style={palette}
      className="relative mt-8 text-foreground transition-colors duration-500 max-md:-mx-(--gutter) md:mt-24 md:rounded-[2rem]"
    >
      <div className="pointer-events-none absolute inset-0 overflow-hidden md:rounded-[2rem]" aria-hidden="true">
        <div className="absolute inset-0 bg-[radial-gradient(48%_60%_at_68%_40%,rgb(255_255_255/0.8),transparent),linear-gradient(160deg,transparent_45%,rgb(0_0_0/0.1))]" />
      </div>

      <div className="relative z-10 px-(--gutter) pt-10 md:px-12 md:pt-14 lg:w-[47%] lg:pr-0 lg:pb-12">
        <p className="text-small font-semibold">{spotlight.kind}</p>
        <h3 className="mt-2 text-title">{spotlight.title}</h3>
        <p className="mt-3 max-w-[32rem] text-muted-foreground">{spotlight.description}</p>

        <div role="group" aria-label="Cores da Bilha" className="mt-6 flex gap-2">
          {spotlight.colors.map((item, i) => (
            <button
              key={item.id}
              type="button"
              aria-pressed={i === active}
              aria-label={item.name}
              onClick={() => setActive(i)}
              className={`grid size-12 place-items-center rounded-full border-2 ${i === active ? 'border-foreground' : 'border-transparent'}`}
            >
              <span
                className="size-8 rounded-full shadow-md shadow-black/25"
                style={{ background: `linear-gradient(${item.cap} 34%, ${item.body} 0)` }}
              />
            </button>
          ))}
          <p className="self-center pl-1 text-small font-semibold" aria-live="polite">
            {color.name}
          </p>
        </div>

        <div className="relative mx-auto mt-6 h-[25rem] max-w-[24rem] md:h-[28rem] lg:hidden">
          <Stage color={color} />
        </div>

        <div className="flex flex-col gap-3 pb-10 max-lg:mt-8 lg:mt-7 lg:pb-0">
          <ul className="mb-4 space-y-3">
            {spotlight.points.map((point) => (
              <li key={point} className="flex gap-3 leading-snug">
                <Check className="mt-0.5 size-5 shrink-0" aria-hidden="true" />
                {point}
              </li>
            ))}
          </ul>
          <a
            href={spotlight.url}
            target="_blank"
            rel="noopener noreferrer"
            className="btn bg-foreground text-white hover:brightness-125 lg:self-start"
          >
            Abrir a página da Bilha <ArrowUpRight className="size-5" aria-hidden="true" />
          </a>
          <a
            href="#contato"
            onClick={() => setType('Site ou loja')}
            className="inline-flex min-h-11 items-center justify-center text-center font-semibold underline decoration-2 underline-offset-8 lg:self-start"
          >
            Quero uma página para o meu produto
          </a>
          <TechnicalDetails title={spotlight.title} technical={spotlight.technical} className="mt-2 border-foreground/20" />
        </div>
      </div>

      <div className="pointer-events-none absolute inset-y-0 right-0 left-[47%] hidden lg:block">
        <Stage color={color} />
      </div>
    </article>
  )
}

function Stage({ color }: { color: (typeof spotlight.colors)[number] }) {
  return (
    <>
      <span
        className="absolute bottom-0 left-[2%] h-8 w-[56%] rounded-full bg-black/35 blur-xl lg:top-[40.5rem] lg:bottom-auto lg:left-[5%] lg:w-[52%]"
        aria-hidden="true"
      />
      <Image
        key={color.id}
        src={image('garrafa', color.id)}
        alt={`Garrafa Bilha na cor ${color.name.toLowerCase()}`}
        width={476}
        height={1204}
        sizes="(max-width: 1024px) 180px, 270px"
        className="absolute bottom-2 left-[4%] z-10 h-[96%] w-auto animate-in fade-in slide-in-from-top-8 duration-500 lg:-top-9 lg:bottom-auto lg:left-[5%] lg:h-[44rem]"
      />
      <PhoneFrame
        key={`${color.id}-celular`}
        shot={{
          label: 'Celular',
          src: image('celular', color.id),
          alt: `Página da Bilha no celular, na cor ${color.name.toLowerCase()}`,
        }}
        sizes="(max-width: 1024px) 200px, 250px"
        className="absolute right-0 bottom-0 w-[47%] max-w-48 shadow-black/40 lg:top-28 lg:right-9 lg:bottom-auto lg:w-[42%] lg:max-w-[15.5rem]"
      />
    </>
  )
}
