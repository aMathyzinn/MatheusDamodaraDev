import type { ReactNode } from 'react'
import Image from 'next/image'
import type { Shot } from '@/lib/site'

export function BrowserFrame({ url, children, className = '' }: { url: string; children: ReactNode; className?: string }) {
  return (
    <div className={`overflow-hidden rounded-xl border border-white/15 bg-[#14161c] shadow-2xl shadow-black/60 ${className}`}>
      <div className="flex h-8 items-center gap-1.5 px-3" aria-hidden="true">
        <span className="size-2 rounded-full bg-white/25" />
        <span className="size-2 rounded-full bg-white/25" />
        <span className="size-2 rounded-full bg-white/25" />
        <span className="ml-2 truncate rounded bg-white/10 px-3 py-0.5 text-[11px] text-white/70">{url}</span>
      </div>
      {children}
    </div>
  )
}

export function PhoneFrame({ shot, sizes, className = '', priority }: { shot: Shot; sizes: string; className?: string; priority?: boolean }) {
  return (
    <div className={`overflow-hidden rounded-[1.25rem] border-4 border-[#2b2f39] bg-[#2b2f39] shadow-2xl shadow-black/70 ${className}`}>
      <Image src={shot.src} alt={shot.alt} width={585} height={1266} sizes={sizes} priority={priority} className="h-auto w-full rounded-2xl" draggable={false} />
    </div>
  )
}
