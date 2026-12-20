import type { ComponentProps } from 'react'
import { Heading, Surface } from '../atoms'

interface PanelProps extends ComponentProps<typeof Surface> {
  title: string
  paragraphs?: string[]
}

export const Panel = ({ title, paragraphs = [], children, ...props }: PanelProps) => (
  <Surface
    className="px-[1.8em] pt-[1.7em] pb-[1.8em] tall:px-[1.25em] tall:pt-[1.25em] tall:pb-[1.4em] tiny:pt-[1em] tiny:pb-[1em] short:px-[1.4em] short:py-[1.1em]"
    {...props}
  >
    <Heading className="mb-[.27em] text-[3.2em] tall:mb-[.23em] tall:text-[2.75em] tiny:text-[2.1em] short:text-[2.4em]">
      {title}
    </Heading>
    {paragraphs.map((paragraph) => (
      <p key={paragraph} className="not-first-of-type:mt-[.6em]">
        {paragraph}
      </p>
    ))}
    {children}
  </Surface>
)
