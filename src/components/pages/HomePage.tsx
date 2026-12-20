import { profile } from '@/content'
import { useStory, useWorld } from '@/hooks'
import { chapters } from '@/story'
import {
  AboutScene,
  ContactScene,
  GuitarScene,
  HeroScene,
  ProjectsScreen,
  SiteHeader,
  WorkScreen,
  WorldStage,
} from '../organisms'
import { ReadingTemplate, StoryTemplate } from '../templates'

export const HomePage = () => {
  const { story, reducedMotion, chapter, openChapter, started } = useStory()
  const { root, status } = useWorld({ story, reducedMotion })

  if (status === 'unsupported') {
    return (
      <ReadingTemplate>
        <HeroScene />
        <AboutScene />
        <WorkScreen />
        <ProjectsScreen />
        <GuitarScene />
        <ContactScene />
      </ReadingTemplate>
    )
  }

  return (
    <StoryTemplate
      ref={root}
      header={<SiteHeader chapter={chapter} onNavigate={story.goTo} />}
      stage={
        <WorldStage ready={status === 'ready'}>
          <WorkScreen embedded />
          <ProjectsScreen embedded />
        </WorldStage>
      }
      hint={profile.scrollHint}
      hintVisible={!started}
    >
      <HeroScene placement="bubble" open={openChapter === chapters.hello} />
      <AboutScene placement="left" open={openChapter === chapters.about} />
      <GuitarScene placement="right" open={openChapter === chapters.guitar} />
      <ContactScene placement="edge" open={openChapter === chapters.contact} />
    </StoryTemplate>
  )
}
