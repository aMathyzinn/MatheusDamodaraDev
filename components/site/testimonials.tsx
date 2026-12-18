import Image from 'next/image'
import { testimonials } from '@/lib/site'
import { Quote } from './quote'
import { SwipeRow } from './swipe-row'

export function Testimonials() {
  return (
    <section id="depoimentos" className="site-section border-y border-white/10 bg-white/[0.03]">
      <div className="site-container">
        <h2 className="section-title">Quem já contratou conta como foi</h2>
        <div className="mt-8 md:mt-12">
          <SwipeRow label="Depoimentos" count={testimonials.length} className="md:grid md:grid-cols-2 md:gap-x-10 md:gap-y-14">
            {testimonials.map((item) => (
              <figure key={item.author} className="md:reveal max-md:w-[84vw] max-md:max-w-md">
                <Image
                  src={item.image}
                  alt={`Tela do projeto ${item.project}`}
                  width={1200}
                  height={675}
                  sizes="(max-width: 768px) 92vw, 520px"
                  className="aspect-video w-full rounded-xl border border-white/10 object-cover"
                />
                <Quote before={item.before} strong={item.strong} after={item.after} />
                <figcaption className="mt-2 md:mt-4">
                  <p className="font-semibold">{item.project}</p>
                  <p className="text-small text-muted-foreground">
                    {item.author} no Discord{item.viaVarejoCode && ', cliente da VarejoCode'}
                  </p>
                </figcaption>
              </figure>
            ))}
          </SwipeRow>
        </div>
      </div>
    </section>
  )
}
