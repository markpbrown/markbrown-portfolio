import { cn } from 'cn'
import type { ComponentProps } from 'react'

interface HeadingProps extends ComponentProps<'h2'> {
  as?: 'h1' | 'h2' | 'h3'
}

export const Heading = ({ as: Tag = 'h2', className, ...props }: HeadingProps) => (
  <Tag className={cn('type-title text-balance', className)} {...props} />
)
