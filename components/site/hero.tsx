import Image from 'next/image'
import { featuredProjects } from '@/lib/site'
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
      <div className="site-container grid items-center gap-10 pt-10 lg:min-h-[calc(100svh-12rem)] lg:grid-cols-[1.1fr_1fr] lg:gap-12 lg:pt-6">
        <div>
          <p className="mb-4 text-body text-muted-foreground">
            <span className="font-semibold text-foreground"><HackerName /></span>, desenvolvedor
          </p>
          <h1 className="text-display">
            Crio sites, sistemas e aplicativos para o seu negócio.
          </h1>
          <p className="mt-5 max-w-[32rem] text-balance text-lead text-muted-foreground">
            Você conta o que precisa, do seu jeito. Eu cuido de toda a parte técnica e entrego pronto para usar.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <WhatsAppLink origin="hero" className="btn btn-primary">Conversar no WhatsApp</WhatsAppLink>
            <a href="#projetos" className="btn btn-outline">Ver projetos</a>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-[32rem]">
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
            <BrowserFrame url={amathyzin.displayUrl} className="w-[84%]">
              <Image src={amathyzin.shots[0].src} alt={amathyzin.shots[0].alt} width={1600} height={900} priority sizes="(max-width: 1024px) 84vw, 430px" className="h-auto w-full" />
            </BrowserFrame>
            <PhoneFrame shot={varejocode.mobileShot} sizes="140px" priority className="-ml-[9%] w-[25%] shrink-0 translate-y-3" />
          </div>
        </div>
      </div>

      <div className="mt-12 border-y border-white/10 bg-white/[0.03] lg:mt-8">
        <dl className="site-container grid grid-cols-2 gap-x-6 gap-y-7 py-7 lg:grid-cols-4">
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
