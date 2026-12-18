'use client'

import { useState } from 'react'
import Image from 'next/image'
import type { FeaturedProject } from '@/lib/site'
import { BrowserFrame, PhoneFrame } from './frames'
import { SwipeRow } from './swipe-row'

export function ShotGallery({ project }: { project: FeaturedProject }) {
  const [active, setActive] = useState(0)
  const shot = project.shots[active]

  return (
    <>
      <div className="md:hidden">
        <SwipeRow label={`Telas do projeto ${project.title}`} count={project.mobileShots.length}>
          {project.mobileShots.map((item) => (
            <figure key={item.src} className="w-[62vw] max-w-64">
              <PhoneFrame shot={item} sizes="256px" />
              <figcaption className="mt-3 text-center text-small font-semibold">{item.label}</figcaption>
            </figure>
          ))}
        </SwipeRow>
      </div>
      <div className="max-md:hidden">
        <div className="relative pr-[9%] pb-6">
          <BrowserFrame url={project.displayUrl}>
            <Image
              key={shot.src}
              src={shot.src}
              alt={shot.alt}
              width={1600}
              height={900}
              sizes="(max-width: 1152px) 92vw, 1000px"
              className="h-auto w-full"
            />
          </BrowserFrame>
          <PhoneFrame shot={project.mobileShots[0]} sizes="190px" className="absolute right-0 bottom-0 w-[17%]" />
        </div>
        <div role="group" aria-label={`Telas do projeto ${project.title}`} className="mt-5 flex flex-wrap gap-2">
          {project.shots.map((item, i) => (
            <button
              key={item.src}
              type="button"
              aria-pressed={i === active}
              onClick={() => setActive(i)}
              className={`min-h-11 rounded-full border px-4 text-small ${
                i === active
                  ? 'border-foreground bg-foreground text-background'
                  : 'border-white/25 text-muted-foreground hover:border-white/60 hover:text-foreground'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>
    </>
  )
}
