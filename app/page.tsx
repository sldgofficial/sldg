import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

import { products } from '@/lib/products'
import { Navbar } from '@/components/navbar'
import { Hero } from '@/components/hero'
import { Footer } from '@/components/footer'
import { ProductGrid } from '@/components/product-grid'

export default function HomePage() {
  const featured = products.slice(0, 6)

  return (
    <div className="min-h-screen bg-grid">
      <Navbar />
      <main>
        <Hero />

        <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className="text-balance text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                Featured Products
              </h2>
              <p className="mt-2 text-pretty text-muted-foreground">
                Hand-picked drops the community can&apos;t stop downloading.
              </p>
            </div>
            <Link
              href="/products"
              className="inline-flex items-center gap-2 text-sm font-semibold text-primary transition-colors hover:text-glow-cyan"
            >
              View all products
              <ArrowRight className="size-4" />
            </Link>
          </div>

          <ProductGrid products={featured} />
        </section>
      </main>
      <Footer />
    </div>
  )
}
