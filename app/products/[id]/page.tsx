import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowLeft, Check, Download, FileBox, ShieldCheck } from 'lucide-react'

import { getProduct, products } from '@/lib/products'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { NeonButton } from '@/components/neon-button'

export function generateStaticParams() {
  return products.map((p) => ({ id: p.id }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>
}): Promise<Metadata> {
  const { id } = await params
  const product = getProduct(id)
  if (!product) return { title: 'Product not found — SLDG' }
  return {
    title: `${product.name} — SLDG`,
    description: product.shortDescription,
  }
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  const product = getProduct(id)

  if (!product) notFound()

  return (
    <div className="min-h-screen bg-grid">
      <Navbar />
      <main className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <Link
          href="/products"
          className="mb-8 inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-primary"
        >
          <ArrowLeft className="size-4" />
          Back to products
        </Link>

        <div className="grid gap-10 lg:grid-cols-2">
          <div className="relative aspect-square overflow-hidden rounded-2xl border border-border/60 bg-card glow-border">
            <Image
              src={product.image || '/placeholder.svg'}
              alt={product.name}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
            <span className="absolute left-4 top-4 rounded-full border border-primary/40 bg-background/70 px-3 py-1 text-xs font-medium text-primary backdrop-blur-md">
              {product.category}
            </span>
          </div>

          <div className="flex flex-col">
            <h1 className="text-balance text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              {product.name}
            </h1>

            <div className="mt-4 flex items-baseline gap-3">
              <span className="text-4xl font-bold text-primary text-glow-cyan">
                ${product.price}
              </span>
              <span className="text-sm text-muted-foreground">
                one-time payment
              </span>
            </div>

            <p className="mt-6 text-pretty leading-relaxed text-muted-foreground">
              {product.description}
            </p>

            <ul className="mt-8 space-y-3">
              {product.highlights.map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm">
                  <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-primary/15 text-primary">
                    <Check className="size-3" />
                  </span>
                  <span className="text-foreground/90">{item}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <NeonButton href="#" className="flex-1">
                <Download className="size-4" />
                Buy Now — ${product.price}
              </NeonButton>
              <NeonButton href="/products" variant="outline">
                Keep browsing
              </NeonButton>
            </div>

            <div className="mt-8 grid gap-3 rounded-2xl border border-border/60 bg-card/60 p-5 text-sm backdrop-blur-md sm:grid-cols-2">
              <div className="flex items-center gap-3 text-muted-foreground">
                <FileBox className="size-4 text-primary" />
                {product.fileInfo}
              </div>
              <div className="flex items-center gap-3 text-muted-foreground">
                <ShieldCheck className="size-4 text-primary" />
                Secure instant download
              </div>
            </div>
          </div>
        </div>

        <RelatedProducts currentId={product.id} category={product.category} />
      </main>
      <Footer />
    </div>
  )
}

function RelatedProducts({
  currentId,
  category,
}: {
  currentId: string
  category: string
}) {
  const related = products
    .filter((p) => p.id !== currentId)
    .sort((a) => (a.category === category ? -1 : 1))
    .slice(0, 3)

  if (related.length === 0) return null

  return (
    <section className="mt-20">
      <h2 className="mb-8 text-2xl font-bold tracking-tight text-foreground">
        You might also like
      </h2>
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
        {related.map((p) => (
          <Link
            key={p.id}
            href={`/products/${p.id}`}
            className="group flex items-center gap-4 rounded-2xl border border-border/60 bg-card p-3 transition-all hover:-translate-y-0.5 hover:border-primary/50 hover:glow-cyan"
          >
            <div className="relative size-16 shrink-0 overflow-hidden rounded-xl">
              <Image
                src={p.image || '/placeholder.svg'}
                alt={p.name}
                fill
                sizes="64px"
                className="object-cover"
              />
            </div>
            <div className="min-w-0">
              <p className="truncate font-semibold text-foreground group-hover:text-primary">
                {p.name}
              </p>
              <p className="text-sm text-primary text-glow-cyan">${p.price}</p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  )
}
