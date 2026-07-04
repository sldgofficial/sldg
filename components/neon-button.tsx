import Link from 'next/link'
import type { ComponentProps } from 'react'

import { cn } from '@/lib/utils'

const base =
  'group/neon relative inline-flex items-center justify-center gap-2 rounded-lg px-6 py-3 text-sm font-semibold tracking-wide transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/70 focus-visible:ring-offset-2 focus-visible:ring-offset-background group-hover:shadow-[0_0_18px_rgba(0,255,255,0.6)]'

  const variants = {
  cyan:
    'bg-primary text-primary-foreground group hover:scale-[1.03] group-hover:shadow-[0_0_12px_rgba(255,0,0,0.8),0_0_28px_rgba(255,0,0,0.5)] transition-all duration-300',
  pink:
    'bg-accent text-accent-foreground group hover:scale-[1.03] transition-all duration-300',
  red: 'bg-primary text-primary-foreground hover:scale-[1.03] hover:bg-red-500 hover:text-white hover:shadow-[0_0_12px_rgba(255,0,0,0.8),0_0_28px_rgba(255,0,0,0.5)] hover:animate-neon-flicker',
  outline:
    'border border-primary/50 bg-primary/5 text-primary group hover:bg-primary/15 hover:scale-[1.03] transition-all duration-300',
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
