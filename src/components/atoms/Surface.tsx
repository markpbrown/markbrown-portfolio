import { cva } from 'class-variance-authority'
import type { VariantProps } from 'class-variance-authority'
import { cn } from 'cn'
import type { ComponentProps } from 'react'

const surfaceVariants = cva('notch', {
  variants: { tone: { paper: 'bg-paper text-ink', night: 'bg-night text-paper' } },
  defaultVariants: { tone: 'night' },
})

type SurfaceProps = ComponentProps<'div'> & VariantProps<typeof surfaceVariants>

export const Surface = ({ tone, className, ...props }: SurfaceProps) => (
  <div className={cn(surfaceVariants({ tone }), className)} {...props} />
)
