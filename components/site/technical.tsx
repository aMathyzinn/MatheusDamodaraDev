import { ChevronDown } from 'lucide-react'
import { skills, technicalServices } from '@/lib/site'

export function Technical() {
  return (
    <section id="tecnico" aria-label="Informações técnicas">
      <div className="site-container">
        <details className="group rounded-2xl border border-white/10 bg-card">
          <summary className="flex items-center justify-between gap-6 p-6 sm:p-8">
            <span>
              <span className="wide block text-subheading">Para quem é da área técnica</span>
              <span className="mt-1 block text-muted-foreground">
                Desenvolvedor Full-Stack & DevOps. Veja a stack completa e os serviços de infraestrutura.
              </span>
            </span>
            <ChevronDown className="size-6 shrink-0 transition-transform group-open:rotate-180" aria-hidden="true" />
          </summary>
          <div className="space-y-8 px-6 pb-8 sm:px-8">
            <dl className="grid gap-x-10 gap-y-6 border-t border-white/10 pt-8 md:grid-cols-2 lg:grid-cols-4">
              {skills.map((group) => (
                <div key={group.category}>
                  <dt className="font-semibold">{group.category}</dt>
                  <dd className="mt-2 font-mono text-code text-muted-foreground">{group.items.join(', ')}</dd>
                </div>
              ))}
            </dl>
            <dl className="grid gap-x-10 gap-y-6 border-t border-white/10 pt-8 md:grid-cols-2 lg:grid-cols-3">
              {technicalServices.map((service) => (
                <div key={service.title}>
                  <dt className="font-semibold">{service.title}</dt>
                  <dd className="mt-2 text-small text-muted-foreground">{service.desc}</dd>
                </div>
              ))}
            </dl>
          </div>
        </details>
      </div>
    </section>
  )
}
