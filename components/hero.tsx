import Image from 'next/image'
import { Sparkles, ArrowRight } from 'lucide-react'

import { NeonButton } from '@/components/neon-button'

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      <Image
        src="/hero-grid.png"
        alt=""
        fill
        priority
        aria-hidden
        className="object-cover opacity-40"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-background/40 via-background/70 to-background" />

      <div className="relative mx-auto flex max-w-6xl flex-col items-center px-4 py-28 text-center sm:px-6 sm:py-36">
        <span className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/40 bg-primary/10 px-4 py-1.5 text-xs font-medium text-primary backdrop-blur-md">
          <Sparkles className="size-3.5" />
          Instant delivery to your inbox
        </span>

        <h1 className="max-w-3xl text-balance text-4xl font-bold leading-[1.05] tracking-tight text-foreground sm:text-6xl">
          Digital Products That{' '}
          <span className="text-primary text-glow-cyan">Hit Different</span>
        </h1>

        <p className="mt-6 max-w-xl text-pretty text-lg leading-relaxed text-muted-foreground">
          Instant downloads. No limits. Premium UI kits, icons, presets and
          templates crafted for builders who ship.
        </p>

        <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row">
          <NeonButton href="/products">
            Browse Products
            <ArrowRight className="size-4" />
          </NeonButton>
          <NeonButton href="/products" variant="outline">
            View Featured
          </NeonButton>
        </div>
      </div>
    </section>
  )
}
