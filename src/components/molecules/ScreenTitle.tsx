import type { ReactNode } from 'react'
import { Heading, Subtitle } from '../atoms'

interface ScreenTitleProps {
  title: string
  subtitle: string
  action?: ReactNode
}

export const ScreenTitle = ({ title, subtitle, action }: ScreenTitleProps) => (
  <div className="mb-[.64em] flex flex-wrap items-start justify-between gap-x-[1em] gap-y-[.6em]">
    <div>
      <Heading className="mb-[.09em] text-[3em] compact:text-[2.5em]">{title}</Heading>
      <Subtitle tone="sky" className="text-[1.36em] compact:text-[1.6em]">
        {subtitle}
      </Subtitle>
    </div>
    {action}
  </div>
)
