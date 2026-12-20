import { cva } from 'class-variance-authority'
import type { VariantProps } from 'class-variance-authority'
import { cn } from 'cn'
import { Slot } from 'radix-ui'
import type { ComponentProps } from 'react'

const buttonVariants = cva(
  'notch [--notch:4px] inline-flex min-h-11 cursor-pointer items-center type-label whitespace-nowrap no-underline transition-[scale,background-color,color] duration-150 select-none hover:bg-lamp hover:text-ink focus-visible:bg-lamp focus-visible:text-ink active:scale-97 motion-reduce:transition-none',
  {
    variants: {
      tone: { ink: 'bg-ink text-paper', paper: 'bg-paper text-ink' },
      size: {
        default: 'justify-center px-[.74em] py-[.48em] text-[1.5em]',
        row: 'w-full justify-between gap-[.6em] px-[.7em] py-[.55em] text-[1.55em]',
      },
    },
    defaultVariants: { tone: 'ink', size: 'default' },
  },
)

interface ButtonProps extends ComponentProps<'button'>, VariantProps<typeof buttonVariants> {
  asChild?: boolean
}

export const Button = ({ className, tone, size, asChild = false, ...props }: ButtonProps) => {
  const Component = asChild ? Slot.Root : 'button'
  return (
    <Component
      data-slot="button"
      className={cn(buttonVariants({ tone, size }), className)}
      {...props}
    />
  )
}
