import type { ReactNode, Ref } from 'react'
import { ScrollHint } from '../atoms'

interface StoryTemplateProps {
  ref: Ref<HTMLDivElement>
  header: ReactNode
  stage: ReactNode
  hint: string
  hintVisible: boolean
  children: ReactNode
}

export const StoryTemplate = (props: StoryTemplateProps) => {
  const { ref, header, stage, hint, hintVisible, children } = props
  return (
    <div ref={ref}>
      {header}
      <main>
        {stage}
        {children}
      </main>
      <ScrollHint visible={hintVisible}>{hint}</ScrollHint>
      <div aria-hidden="true" className="h-[950lvh]" />
    </div>
  )
}
