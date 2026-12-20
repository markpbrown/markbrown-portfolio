import type { PropsWithChildren } from 'react'
import { SpeechTail, Surface } from '../atoms'

interface SpeechBubbleProps extends PropsWithChildren {
  tail: boolean
}

export const SpeechBubble = ({ tail, children }: SpeechBubbleProps) => (
  <div className="relative drop-shadow-[0_6px_0_rgb(0_0_0/.35)]">
    <Surface
      tone="paper"
      className="px-[2.3em] pt-[2.1em] pb-[2.2em] tall:px-[1.4em] tall:pt-[1.5em] tall:pb-[1.6em]"
    >
      {children}
    </Surface>
    {tail && <SpeechTail />}
  </div>
)
