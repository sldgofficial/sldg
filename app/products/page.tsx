import type { Metadata } from 'next'

import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { ProductsBrowser } from '@/components/products-browser'

export const metadata: Metadata = {
  title: 'Products — SLDG',
  description:
    'Browse premium digital products: UI kits, icons, presets, templates, fonts and 3D assets.',
}

export default function ProductsPage() {
  return (
    <div className="min-h-screen bg-grid">
      <Navbar />
      <main className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <header className="mb-10 max-w-2xl">
          <h1 className="text-balance text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
            All <span className="text-primary text-glow-cyan">Products</span>
          </h1>
          <p className="mt-3 text-pretty text-lg leading-relaxed text-muted-foreground">
            Filter by category and find your next favorite download. Every
            purchase delivers instantly.
          </p>
        </header>

        <ProductsBrowser />
      </main>
      <Footer />
    </div>
  )
}
