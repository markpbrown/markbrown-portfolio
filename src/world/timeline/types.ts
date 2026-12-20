import type { Vec3 } from '../core'

export interface Pose {
  hip: number
  lean: number
  rightHand: Vec3
  leftHand: Vec3
  rightElbow: Vec3
  leftElbow: Vec3
  foot: number
  sit: number
  guitar: number
  wave: number
  grin: number
}

export interface Placement {
  x: number
  z: number
  yaw: number
}

export type PoseName = 'stand' | 'wave' | 'type' | 'play'

export type Keyframe = [time: number, ...values: number[]]

export type Shot = [
  x: number,
  y: number,
  z: number,
  aimX: number,
  aimY: number,
  aimZ: number,
  fov: number,
]

export interface Mood {
  levels: Record<
    'ambient' | 'key' | 'screen' | 'sign' | 'clouds' | 'stars' | 'sunX' | 'sunY' | 'moonY',
    number
  >
  colors: Record<'ambient' | 'key' | 'sky' | 'towers' | 'windows' | 'clouds' | 'sun', number>
}
