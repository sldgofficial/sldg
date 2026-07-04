import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

import type { Product } from '@/lib/products'

export function ProductCard({ product }: { product: Product }) {
  return (
    <article className="group relative flex flex-col overflow-hidden rounded-2xl border border-border/60 bg-card transition-all duration-300 hover:-translate-y-1 hover:border-primary/50 hover:glow-cyan">
      <Link
        href={`/products/${product.id}`}
        className="relative block aspect-[4/3] overflow-hidden"
      >
        <Image
          src={product.image || '/placeholder.svg'}
          alt={product.name}
          fill
          sizes="(max-width: 768px) 100vw, 33vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-card via-card/20 to-transparent" />
        <span className="absolute left-3 top-3 rounded-full border border-primary/40 bg-background/70 px-3 py-1 text-xs font-medium text-primary backdrop-blur-md">
          {product.category}
        </span>
      </Link>

      <div className="flex flex-1 flex-col gap-3 p-5">
        <div className="flex items-start justify-between gap-3">
          <h3 className="text-balance text-lg font-semibold text-foreground transition-colors group-hover:text-primary">
            <Link href={`/products/${product.id}`}>{product.name}</Link>
          </h3>
          <div className="flex flex-col items-end gap-1">
  <span className="text-2xl font-bold tracking-tight text-primary text-glow-cyan">
    ${product.price}
  </span>

  <span className="text-xs text-muted-foreground">
    One-time purchase
  </span>
</div>
        </div>

        <p className="text-pretty text-sm leading-relaxed text-muted-foreground">
          {product.shortDescription}
        </p>

       <a
  href={product.paypalLink}
  target="_blank"
  rel="noopener noreferrer"
  className="mt-auto inline-flex items-center justify-center gap-2 rounded-lg bg-primary py-2.5 text-sm font-semibold text-primary-foreground transition-all duration-300 hover:scale-[1.02] hover:bg-red-500 hover:text-white hover:shadow-[0_0_12px_rgba(255,0,0,0.8),0_0_28px_rgba(255,0,0,0.5)] hover:animate-neon-flicker"
>
  Buy Now
  <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
</a>
      </div>
    </article>
  )
}
