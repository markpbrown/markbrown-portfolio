import { heroLinks, profile } from '@/content'
import { Heading, Subtitle } from '../atoms'
import { LinkRow, Scene, SpeechBubble } from '../molecules'
import type { SceneOrganismProps } from './types'

export const HeroScene = (props: SceneOrganismProps) => (
  <Scene id="hello" {...props}>
    <SpeechBubble tail={props.placement === 'bubble'}>
      <Heading as="h1" className="text-[5.1em] text-wrap tall:text-[3.78em]">
        {profile.greeting} <br />
        {profile.name}
      </Heading>
      <Subtitle className="mt-[.43em] mb-[.67em] text-[2.3em] tall:mt-[.38em] tall:mb-[.56em] tall:text-[2em]">
        {profile.role}
      </Subtitle>
      <LinkRow links={heroLinks} />
    </SpeechBubble>
  </Scene>
)
