import { contact } from '@/content'
import { ContactList, Panel, Scene } from '../molecules'
import type { SceneOrganismProps } from './types'

export const ContactScene = (props: SceneOrganismProps) => (
  <Scene id="contact" {...props}>
    <Panel tone="paper" title={contact.title}>
      <ContactList links={contact.links} />
    </Panel>
  </Scene>
)
