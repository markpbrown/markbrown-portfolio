import { about, education } from '@/content'
import { EducationCard, Panel, Scene } from '../molecules'
import type { SceneOrganismProps } from './types'

export const AboutScene = (props: SceneOrganismProps) => (
  <Scene id="about" {...props}>
    <Panel title={about.title} paragraphs={about.paragraphs}>
      <EducationCard education={education} />
    </Panel>
  </Scene>
)
