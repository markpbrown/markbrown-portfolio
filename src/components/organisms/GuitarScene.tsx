import { guitar } from '@/content'
import { DetailList, Panel, Scene } from '../molecules'
import type { SceneOrganismProps } from './types'

export const GuitarScene = (props: SceneOrganismProps) => (
  <Scene id="guitar" {...props}>
    <Panel title={guitar.title} paragraphs={guitar.paragraphs}>
      <DetailList details={guitar.details} />
    </Panel>
  </Scene>
)
