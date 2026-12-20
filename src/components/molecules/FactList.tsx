import { cn } from 'cn'
import type { ComponentProps } from 'react'
import type { Fact } from '@/content'

interface FactListProps extends ComponentProps<'dl'> {
  facts: Fact[]
}

export const FactList = ({ facts, className, ...props }: FactListProps) => (
  <dl className={cn(className)} {...props}>
    {facts.map(({ label, value }) => (
      <div
        key={label}
        className="grid grid-cols-[var(--fact-label,5.4em)_1fr] gap-x-[1em] border-t-2 border-current/15 py-[.36em] compact:py-[.26em]"
      >
        <dt className="type-label pt-[.1em] text-[1.3em] text-lamp">{label}</dt>
        <dd>{value}</dd>
      </div>
    ))}
  </dl>
)
