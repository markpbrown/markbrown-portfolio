export interface StorySnapshot {
  chapter: number
  openChapter: number | null
  started: boolean
}

export type FrameListener = (position: number, now: number, arrival: number) => void

export interface Story {
  start: () => () => void
  release: () => void
  goTo: (chapter: number) => void
  onFrame: (listener: FrameListener) => () => void
  subscribe: (listener: () => void) => () => void
  getSnapshot: () => StorySnapshot
}

export type Direction = 1 | -1

export interface GestureHandlers {
  onStep: (direction: Direction) => void
  onEdge: (direction: Direction) => void
}

export interface Glide {
  from: number
  to: number
  velocity: number
  start: number
  duration: number
}
