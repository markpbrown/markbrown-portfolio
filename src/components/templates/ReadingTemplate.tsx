import type { PropsWithChildren } from 'react'

export const ReadingTemplate = ({ children }: PropsWithChildren) => (
  <main className="grid gap-10 px-4 py-12">{children}</main>
)
