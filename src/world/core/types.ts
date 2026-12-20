export type Vec3 = [x: number, y: number, z: number]

export interface Block {
  size: Vec3
  color: number
  at: Vec3
  turn?: Vec3
  glow?: boolean
}

export type Random = (min?: number, max?: number) => number

export type Outline = [x: number, y: number][]
