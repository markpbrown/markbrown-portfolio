import type { ComponentProps } from 'react'

export type ScenePlacement = 'flow' | 'bubble' | 'left' | 'right' | 'edge'

export interface SceneProps extends ComponentProps<'section'> {
  placement?: ScenePlacement
  open?: boolean
}
