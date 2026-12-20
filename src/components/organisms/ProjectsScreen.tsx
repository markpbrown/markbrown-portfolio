import { project } from '@/content'
import { FileTab, ProjectDetails, ScreenBody, ScreenFrame } from '../molecules'
import type { ScreenOrganismProps } from './types'

export const ProjectsScreen = ({ embedded }: ScreenOrganismProps) => (
  <ScreenFrame embedded={embedded} aria-label="Projects">
    <FileTab name={project.fileName} />
    <ScreenBody>
      <ProjectDetails project={project} />
    </ScreenBody>
  </ScreenFrame>
)
