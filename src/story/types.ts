export interface StorySnapshot {
  chapter: number
  openChapter: number | null
  started: boolean
}

export type FrameListener = (position: number, now: number, arrival: number) => void

export interface Story {
  start: () => () => void
  goTo: (chapter: number) => void
  onFrame: (listener: FrameListener) => () => void
  subscribe: (listener: () => void) => () => void
  getSnapshot: () => StorySnapshot
}
