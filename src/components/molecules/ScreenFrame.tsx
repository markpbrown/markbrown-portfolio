import { cn } from 'cn'
import type { ComponentProps } from 'react'

interface ScreenFrameProps extends ComponentProps<'article'> {
  embedded?: boolean
}

const embeddedLayout =
  'absolute top-0 left-0 [container-type:size] backface-hidden group-data-[interactive=true]/screens:pointer-events-auto'

const readingLayout = 'notch @container mx-auto w-full max-w-4xl'

export const ScreenFrame = (props: ScreenFrameProps) => {
  const { embedded = false, className, children, ...rest } = props
  return (
    <article
      data-world={embedded ? 'screen' : undefined}
      className={cn('bg-screen text-frost', embedded ? embeddedLayout : readingLayout, className)}
      {...rest}
    >
      <div className="flex h-full flex-col text-[22px] compact:text-[15px] snug:text-[14px] roomy:text-[clamp(16px,3.25cqw,24px)]">
        {children}
      </div>
    </article>
  )
}
