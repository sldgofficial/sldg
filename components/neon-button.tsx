import Link from 'next/link'
import type { ComponentProps } from 'react'

import { cn } from '@/lib/utils'

const base =
  'group/neon relative inline-flex items-center justify-center gap-2 rounded-lg px-6 py-3 text-sm font-semibold tracking-wide transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/70 focus-visible:ring-offset-2 focus-visible:ring-offset-background'

const variants = {
  cyan: 'bg-primary text-primary-foreground hover:scale-[1.03] hover:glow-cyan',
  pink: 'bg-accent text-accent-foreground hover:scale-[1.03] hover:glow-pink',
  outline:
    'border border-primary/50 bg-primary/5 text-primary hover:bg-primary/15 hover:scale-[1.03] hover:glow-cyan',
}

type Variant = keyof typeof variants

export function NeonButton({
  href,
  variant = 'cyan',
  className,
  children,
  ...props
}: {
  href: string
  variant?: Variant
} & Omit<ComponentProps<typeof Link>, 'href'>) {
  return (
    <Link
      href={href}
      className={cn(base, variants[variant], className)}
      {...props}
    >
      {children}
    </Link>
  )
}
