import Image from 'next/image'
import { ArrowUpRight, Check, ChevronDown } from 'lucide-react'
import { featuredProjects, otherProjects, type TechnicalInfo } from '@/lib/site'
import { ShotGallery } from './shot-gallery'

function TechnicalDetails({ title, technical }: { title: string; technical: TechnicalInfo }) {
  return (
    <details className="group mt-6 border-t border-white/10">
      <summary className="flex min-h-12 items-center justify-between gap-4 text-small text-muted-foreground hover:text-foreground">
        Detalhes técnicos
        <ChevronDown className="size-4 transition-transform group-open:rotate-180" aria-hidden="true" />
      </summary>
      <div className="pb-3 text-small text-muted-foreground">
        <p>{technical.summary}</p>
        <p className="mt-2 font-mono text-code">{technical.tech.join(', ')}</p>
        {technical.codeUrl && (
          <a href={technical.codeUrl} target="_blank" rel="noopener noreferrer" className="mt-2 inline-flex min-h-11 items-center underline underline-offset-4 hover:text-foreground">
            Ver código do {title}
          </a>
        )}
      </div>
    </details>
  )
}

export function Projects() {
  return (
    <section id="projetos" className="site-section">
      <div className="site-container">
        <h2 className="section-title">Projetos no ar, com gente usando</h2>
        <p className="section-lead">Toque nos nomes abaixo de cada imagem para ver o projeto por dentro.</p>

        <div className="mt-12 space-y-24">
          {featuredProjects.map((project) => (
            <article key={project.title}>
              <div className="reveal">
                <ShotGallery project={project} />
              </div>
              <div className="mt-8 grid gap-8 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
                <div>
                  <p className="text-small text-muted-foreground">{project.kind}</p>
                  <h3 className="mt-1 text-heading">{project.title}</h3>
                  <p className="mt-3 max-w-[36rem] text-muted-foreground">{project.description}</p>
                  <a href={project.url} target="_blank" rel="noopener noreferrer" className="btn btn-outline mt-6">
                    Visitar {project.displayUrl} <ArrowUpRight className="size-5" aria-hidden="true" />
                  </a>
                </div>
                <div>
                  <ul className="space-y-4">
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

        <h3 className="mt-24 text-heading">Também faço programas de computador</h3>
        <div className="mt-8 grid items-start gap-5 md:grid-cols-2">
          {otherProjects.map((project) => (
            <article key={project.title} className="reveal overflow-hidden rounded-2xl border border-white/10 bg-card">
              <Image src={project.src} alt={project.alt} width={1600} height={900} sizes="(max-width: 768px) 92vw, 540px" className="aspect-video w-full object-cover" />
              <div className="p-6 sm:p-8">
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
        </div>
      </div>
    </section>
  )
}
