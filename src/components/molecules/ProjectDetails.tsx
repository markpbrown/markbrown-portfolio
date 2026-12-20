import type { Project } from '@/content'
import { TechList } from '../atoms'
import { ScreenTitle } from './ScreenTitle'

interface ProjectDetailsProps {
  project: Project
}

export const ProjectDetails = ({ project }: ProjectDetailsProps) => {
  const { title, subtitle, image, paragraphs, technologies } = project
  return (
    <>
      <ScreenTitle title={title} subtitle={subtitle} />
      <div className="grid gap-x-7 @min-[560px]:grid-cols-[44%_1fr] compact:gap-x-5 compact:@min-[560px]:grid-cols-[34%_1fr] roomy:grid-cols-1">
        <img
          src={image.src}
          alt={image.alt}
          width={image.width}
          height={image.height}
          loading="lazy"
          decoding="async"
          className="h-auto w-full @max-[560px]:mb-[.8em] @max-[560px]:hidden roomy:block roomy:mb-[.8em] roomy:max-h-[29cqh] roomy:object-cover"
        />
        <div className="text-[.91em] compact:text-[1em] roomy:text-[1em]">
          {paragraphs.map((paragraph) => (
            <p key={paragraph} className="mb-[.5em]">
              {paragraph}
            </p>
          ))}
          <TechList technologies={technologies} />
        </div>
      </div>
    </>
  )
}
