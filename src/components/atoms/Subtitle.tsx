import { cva } from 'class-variance-authority'
import type { VariantProps } from 'class-variance-authority'
import { cn } from 'cn'
import type { ComponentProps } from 'react'

const subtitleVariants = cva('type-label text-balance', {
  variants: { tone: { rust: 'text-rust', sky: 'text-sky' } },
  defaultVariants: { tone: 'rust' },
})

type SubtitleProps = ComponentProps<'p'> & VariantProps<typeof subtitleVariants>

export const Subtitle = ({ tone, className, ...props }: SubtitleProps) => (
  <p className={cn(subtitleVariants({ tone }), className)} {...props} />
)
