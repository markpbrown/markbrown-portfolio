import { job } from '@/content'
import { ActionLink, Heading } from '../atoms'
import { FactList, FileTab, ScreenBody, ScreenFrame, ScreenTitle } from '../molecules'
import type { ScreenOrganismProps } from './types'

export const WorkScreen = ({ embedded }: ScreenOrganismProps) => (
  <ScreenFrame embedded={embedded} aria-label="Work experience">
    <FileTab name={job.fileName} />
    <ScreenBody>
      <ScreenTitle
        title={job.company}
        subtitle={job.role}
        action={
          <ActionLink tone="paper" href={job.website.href}>
            {job.website.label}
          </ActionLink>
        }
      />
      {job.paragraphs.map((paragraph) => (
        <p key={paragraph} className="mb-[.8em]">
          {paragraph}
        </p>
      ))}
      <Heading as="h3" className="mb-[.4em] text-[1.7em]">
        {job.exposureTitle}
      </Heading>
      <FactList facts={job.exposure} />
    </ScreenBody>
  </ScreenFrame>
)
