import type { PropsWithChildren } from 'react'

export const ScreenBody = ({ children }: PropsWithChildren) => (
  <div className="px-[1.55em] pt-[1.2em] pb-[1.1em] leading-[1.42] compact:px-[1.2em] compact:pt-[1.1em] snug:pt-[.9em] snug:leading-[1.36] compact:pb-[.6em]">
    {children}
  </div>
)
