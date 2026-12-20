import type { SceneProps } from '../molecules'

export type SceneOrganismProps = Pick<SceneProps, 'placement' | 'open'>

export interface ScreenOrganismProps {
  embedded?: boolean
}
