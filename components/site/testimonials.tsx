import Image from 'next/image'
import { testimonials } from '@/lib/site'

export function Testimonials() {
  return (
    <section id="depoimentos" className="site-section border-y border-white/10 bg-white/[0.03]">
      <div className="site-container">
        <h2 className="section-title">Quem já contratou conta como foi</h2>
        <div className="mt-12 grid gap-x-10 gap-y-14 md:grid-cols-2">
          {testimonials.map((item) => (
            <figure key={item.author} className="reveal">
              <Image
                src={item.image}
                alt={`Tela do projeto ${item.project}`}
                width={1200}
                height={675}
                sizes="(max-width: 768px) 92vw, 520px"
                className="aspect-video w-full rounded-xl border border-white/10 object-cover"
              />
              <blockquote className="mt-6 -indent-[0.45em] text-muted-foreground">
                “{item.before}
                <strong className="font-semibold text-foreground">{item.strong}</strong>
                {item.after}”
              </blockquote>
              <figcaption className="mt-4">
                <p className="font-semibold">{item.project}</p>
                <p className="text-small text-muted-foreground">
                  {item.author} no Discord{item.viaVarejoCode && ', cliente da VarejoCode'}
                </p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
