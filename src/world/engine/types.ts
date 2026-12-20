import type { Placement, Pose } from '../timeline'

export interface Viewport {
  width: number
  height: number
  safeHeight: number
  tall: boolean
}

export interface Lens {
  zoom: number
  shift: number
}

export interface SceneState {
  character: Placement
  chair: Placement
  pose: Pose
  shot: number[]
  lens: Lens
  hour: number
  show: number
  screens: number
  sway: number
  walk: number
  stride: number
  guitarInHands: boolean
  pointOfView: boolean
}

export interface Frame {
  state: SceneState
  time: number
  delta: number
  live: number
  pointer: { x: number; y: number }
  hop: number
}

export interface WorldElements {
  stage: HTMLElement
  safeArea: HTMLElement
  canvas: HTMLCanvasElement
  perspective: HTMLElement
  camera: HTMLElement
  screens: HTMLElement[]
  panels: (HTMLElement | null)[]
}

export interface WorldOptions {
  elements: WorldElements
  reducedMotion: boolean
}

export interface World {
  ready: Promise<void>
  render: (position: number, now: number, arrival: number) => void
  dispose: () => void
}
