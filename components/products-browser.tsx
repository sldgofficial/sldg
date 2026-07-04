'use client'

import { useMemo, useState } from 'react'

import { categories, products, type ProductCategory } from '@/lib/products'
import { ProductGrid } from '@/components/product-grid'
import { cn } from '@/lib/utils'

type Filter = 'All' | ProductCategory
type SortKey = 'featured' | 'price-asc' | 'price-desc'

const filters: Filter[] = ['All', ...categories]

export function ProductsBrowser() {
  const [active, setActive] = useState<Filter>('All')
  const [sort, setSort] = useState<SortKey>('featured')

  const visible = useMemo(() => {
    const filtered =
      active === 'All'
        ? products
        : products.filter((p) => p.category === active)

    const sorted = [...filtered]
    if (sort === 'price-asc') sorted.sort((a, b) => a.price - b.price)
    if (sort === 'price-desc') sorted.sort((a, b) => b.price - a.price)
    return sorted
  }, [active, sort])

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-4 rounded-2xl border border-border/60 bg-card/60 p-4 backdrop-blur-md sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap gap-2">
          {filters.map((filter) => (
            <button
              key={filter}
              type="button"
              onClick={() => setActive(filter)}
              className={cn(
                'rounded-full border px-4 py-1.5 text-sm font-medium transition-all',
                active === filter
                  ? 'border-primary/60 bg-primary/15 text-primary glow-border'
                  : 'border-border/60 text-muted-foreground hover:border-primary/40 hover:text-foreground',
              )}
            >
              {filter}
            </button>
          ))}
        </div>

        <label className="flex items-center gap-2 text-sm text-muted-foreground">
          <span className="hidden sm:inline">Sort</span>
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value as SortKey)}
            className="rounded-lg border border-border/60 bg-background px-3 py-2 text-sm text-foreground outline-none transition-colors focus-visible:border-primary/60"
          >
            <option value="featured">Featured</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
          </select>
        </label>
      </div>

      <p className="text-sm text-muted-foreground">
        Showing{' '}
        <span className="font-semibold text-foreground">{visible.length}</span>{' '}
        {visible.length === 1 ? 'product' : 'products'}
      </p>

      <ProductGrid products={visible} />
    </div>
  )
}
