import Link from 'next/link'
import { Zap } from 'lucide-react'

export function Footer() {
  return (
    <footer className="mt-24 border-t border-border/60 bg-background">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-4 py-12 sm:px-6 md:flex-row md:items-center md:justify-between">
        <div className="space-y-3">
          <Link href="/" className="flex items-center gap-2">
            <span className="flex size-8 items-center justify-center rounded-lg bg-primary/15 text-primary glow-border">
              <Zap className="size-4" />
            </span>
            <span className="text-lg font-bold tracking-[0.25em] text-foreground">
              SLDG
            </span>
          </Link>
          <p className="max-w-xs text-sm leading-relaxed text-muted-foreground">
            Premium digital products for builders. Instant downloads, no limits.
          </p>
        </div>

        <nav className="flex flex-wrap gap-x-8 gap-y-3 text-sm">
          <Link
            href="/"
            className="text-muted-foreground transition-colors hover:text-primary"
          >
            Home
          </Link>
          <Link
            href="/products"
            className="text-muted-foreground transition-colors hover:text-primary"
          >
            Products
          </Link>
          <span className="text-muted-foreground">support@sldg.store</span>
        </nav>
      </div>

      <div className="border-t border-border/60">
        <p className="mx-auto max-w-6xl px-4 py-6 text-center text-xs text-muted-foreground sm:px-6">
          © {new Date().getFullYear()} SLDG. All rights reserved.
        </p>
      </div>
    </footer>
  )
}
