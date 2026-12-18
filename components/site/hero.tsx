import Image from 'next/image'
import { featuredProjects, spotlight } from '@/lib/site'
import { BrowserFrame, PhoneFrame } from './frames'
import { HackerName } from './hacker-name'
import { WhatsAppLink } from './whatsapp-link'

const proof = [
  { value: '5+ anos', label: 'criando sites e sistemas' },
  { value: '+1 milhão', label: 'de downloads no aMathyzin' },
  { value: 'Milhares', label: 'de usuários ao mesmo tempo no aMathyzin' },
  { value: '99,9%', label: 'do tempo no ar, no aMathyzin' },
]

export function Hero() {
  const [amathyzin, varejocode] = featuredProjects

  return (
    <section id="inicio" className="overflow-hidden pt-16">
      <div className="site-container grid items-center gap-8 pt-5 md:gap-10 md:pt-10 lg:min-h-[calc(100svh-12rem)] lg:grid-cols-[1.1fr_1fr] lg:gap-12 lg:pt-6">
        <div>
          <div className="mb-5 flex items-center gap-3.5 md:mb-4">
            <div className="relative size-16 shrink-0 overflow-hidden rounded-full bg-gradient-to-b from-[#0b1a30] to-[#0a4f94] md:hidden">
              <Image
                src="/images/matheusdamodara.webp"
                alt="Foto de Matheus Damodara"
                fill
                priority
                sizes="112px"
                className="scale-[1.35] object-cover object-[50%_42%]"
              />
            </div>
            <p className="text-body leading-snug text-muted-foreground md:leading-[1.6]">
              <span className="font-semibold text-foreground">
                <HackerName />
              </span>
              <span className="max-md:hidden">, </span>
              <span className="max-md:block">desenvolvedor</span>
            </p>
          </div>
          <h1 className="text-display">Crio sites, sistemas e aplicativos para o seu negócio.</h1>
          <p className="mt-4 max-w-[32rem] md:mt-5 text-balance text-lead text-muted-foreground">
            Você conta o que precisa, do seu jeito. Eu cuido de toda a parte técnica e entrego pronto para usar.
          </p>
          <div id="cta-inicio" className="mt-6 flex flex-col gap-3 sm:flex-row md:mt-8">
            <WhatsAppLink origin="hero" className="btn btn-primary">
              Conversar no WhatsApp
            </WhatsAppLink>
            <a href="#projetos" className="btn btn-outline max-md:hidden">
              Ver projetos
            </a>
          </div>
        </div>

        <a href="#projetos" aria-label="Ver projetos" className="relative -mx-5 block h-64 overflow-hidden md:hidden">
          <span className="absolute inset-x-10 top-10 bottom-0 rounded-full bg-accent/30 blur-3xl" aria-hidden="true" />
          <span className="absolute inset-x-0 top-1 flex items-start justify-center" aria-hidden="true">
            <PhoneFrame shot={amathyzin.mobileShots[1]} sizes="150px" className="mt-12 -mr-7 w-[37%] max-w-44 -rotate-3" />
            <PhoneFrame shot={spotlight.shots.mobile} sizes="190px" priority className="z-10 w-[46%] max-w-56" />
            <PhoneFrame shot={varejocode.mobileShots[0]} sizes="150px" className="mt-12 -ml-7 w-[37%] max-w-44 rotate-3" />
          </span>
        </a>

        <div className="relative mx-auto hidden w-full max-w-[32rem] md:block">
          <div className="absolute inset-x-4 top-[34%] bottom-16 rounded-full bg-accent/25 blur-3xl" aria-hidden="true" />
          <div className="relative mx-auto aspect-square w-[78%] overflow-hidden [mask-image:linear-gradient(to_bottom,transparent,black_14%,black_88%,transparent)]">
            <Image
              src="/images/matheusdamodara.webp"
              alt="Foto de Matheus Damodara"
              fill
              priority
              sizes="(max-width: 1024px) 78vw, 400px"
              className="object-cover [mask-image:linear-gradient(to_right,transparent,black_24%)]"
            />
          </div>
          <div className="relative -mt-[14%] flex items-end pb-4">
            <BrowserFrame url={spotlight.displayUrl} className="w-[84%]">
              <Image
                src={spotlight.shots.desktop.src}
                alt={spotlight.shots.desktop.alt}
                width={1600}
                height={900}
                priority
                sizes="(max-width: 1024px) 84vw, 430px"
                className="h-auto w-full"
              />
            </BrowserFrame>
            <PhoneFrame
              shot={amathyzin.mobileShots[0]}
              sizes="140px"
              priority
              className="-ml-[9%] w-[25%] shrink-0 translate-y-3"
            />
          </div>
        </div>
      </div>

      <div className="relative border-y border-white/10 bg-[#0b0c12] md:mt-12 md:bg-white/[0.03] lg:mt-8">
        <dl className="site-container grid grid-cols-2 gap-x-6 gap-y-5 py-6 md:gap-y-7 md:py-7 lg:grid-cols-4">
          {proof.map((item) => (
            <div key={item.label} className="flex flex-col">
              <dt className="order-2 mt-1 text-small text-muted-foreground">{item.label}</dt>
              <dd className="wide text-heading">{item.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
