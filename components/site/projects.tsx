import Image from 'next/image'
import { ArrowUpRight, Check } from 'lucide-react'
import { featuredProjects, otherProjects } from '@/lib/site'
import { ShotGallery } from './shot-gallery'
import { Spotlight } from './spotlight'
import { SwipeRow } from './swipe-row'
import { TechnicalDetails } from './technical-details'

export function Projects() {
  return (
    <section id="projetos" className="site-section">
      <div className="site-container">
        <h2 className="section-title">Projetos que você pode abrir agora</h2>
        <p className="section-lead">Comece pela Bilha: toque nas cores e veja a página mudar junto com o produto.</p>

        <Spotlight />

        <h3 className="mt-16 text-heading md:mt-28">No ar, com gente usando</h3>
        <p className="mt-2 text-muted-foreground max-md:hidden">
          Clique nos nomes abaixo de cada imagem para ver o projeto por dentro.
        </p>
        <p className="mt-2 text-muted-foreground md:hidden">Passe o dedo nas telas para ver cada projeto por dentro.</p>

        <div className="mt-8 space-y-16 md:mt-10 md:space-y-24">
          {featuredProjects.map((project) => (
            <article key={project.title}>
              <div className="mb-5 md:hidden">
                <p className="text-small text-muted-foreground">{project.kind}</p>
                <h4 className="mt-0.5 text-heading">{project.title}</h4>
              </div>
              <div className="md:reveal">
                <ShotGallery project={project} />
              </div>
              <div className="mt-6 grid gap-6 md:mt-8 md:gap-8 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
                <div>
                  <p className="text-small text-muted-foreground max-md:hidden">{project.kind}</p>
                  <h4 className="mt-1 text-heading max-md:hidden">{project.title}</h4>
                  <p className="max-w-[36rem] md:mt-3 text-muted-foreground">{project.description}</p>
                  <a href={project.url} target="_blank" rel="noopener noreferrer" className="btn btn-outline mt-6 max-md:w-full">
                    Visitar {project.displayUrl} <ArrowUpRight className="size-5" aria-hidden="true" />
                  </a>
                </div>
                <div>
                  <ul className="space-y-3 md:space-y-4">
                    {project.points.map((point) => (
                      <li key={point} className="flex gap-3 leading-snug">
                        <Check className="mt-0.5 size-5 shrink-0 text-accent" aria-hidden="true" />
                        {point}
                      </li>
                    ))}
                  </ul>
                  <TechnicalDetails title={project.title} technical={project.technical} />
                </div>
              </div>
            </article>
          ))}
        </div>

        <h3 className="mt-16 text-heading md:mt-24">Também faço programas de computador</h3>
        <div className="mt-6 md:mt-8">
          <SwipeRow
            label="Programas de computador"
            count={otherProjects.length}
            className="md:grid md:items-start md:gap-5 md:grid-cols-2"
          >
            {otherProjects.map((project) => (
              <article
                key={project.title}
                className="md:reveal overflow-hidden rounded-2xl border border-white/10 bg-card max-md:w-[82vw] max-md:max-w-96"
              >
                <Image
                  src={project.src}
                  alt={project.alt}
                  width={1600}
                  height={900}
                  sizes="(max-width: 768px) 92vw, 540px"
                  className="aspect-video w-full object-cover"
                />
                <div className="p-5 md:p-8">
                  <p className="text-small text-muted-foreground">{project.kind}</p>
                  <h4 className="mt-1 text-subheading">{project.title}</h4>
                  <p className="mt-2 text-muted-foreground">{project.description}</p>
                  <a href={project.url} target="_blank" rel="noopener noreferrer" className="link-arrow mt-3">
                    Ver página do programa <ArrowUpRight className="size-5" aria-hidden="true" />
                  </a>
                  <TechnicalDetails title={project.title} technical={project.technical} />
                </div>
              </article>
            ))}
          </SwipeRow>
        </div>
      </div>
    </section>
  )
}
