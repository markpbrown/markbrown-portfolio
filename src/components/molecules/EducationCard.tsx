import type { Education } from '@/content'
import { Heading } from '../atoms'
import { FactList } from './FactList'

interface EducationCardProps {
  education: Education
}

export const EducationCard = ({ education }: EducationCardProps) => {
  const { title, qualification, facts } = education
  return (
    <div className="mt-[1.3em] [--fact-label:4.2em] tiny:mt-[.8em] short:mt-[.8em] short:[--fact-label:3.6em]">
      <Heading as="h3" className="text-[2.1em]">
        {title}
      </Heading>
      <p className="mt-[.5em] mb-[.6em] text-[1.16em] leading-[1.3] font-bold text-white">
        {qualification}
      </p>
      <FactList
        facts={facts}
        className="short:grid short:grid-cols-[5fr_7fr] short:gap-x-[1.2em]"
      />
    </div>
  )
}
