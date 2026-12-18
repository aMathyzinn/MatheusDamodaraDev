import { ChevronDown } from 'lucide-react'
import type { TechnicalInfo } from '@/lib/site'

export function TechnicalDetails({
  title,
  technical,
  className = 'mt-6 border-white/10',
}: {
  title: string
  technical: TechnicalInfo
  className?: string
}) {
  return (
    <details className={`group border-t ${className}`}>
      <summary className="flex min-h-12 items-center justify-between gap-4 text-small text-muted-foreground hover:text-foreground">
        Detalhes técnicos
        <ChevronDown className="size-4 transition-transform group-open:rotate-180" aria-hidden="true" />
      </summary>
      <div className="pb-3 text-small text-muted-foreground">
        <p>{technical.summary}</p>
        <p className="mt-2 font-mono text-code">{technical.tech.join(', ')}</p>
        {technical.codeUrl && (
          <a
            href={technical.codeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2 inline-flex min-h-11 items-center underline underline-offset-4 hover:text-foreground"
          >
            Ver código do {title}
          </a>
        )}
      </div>
    </details>
  )
}
