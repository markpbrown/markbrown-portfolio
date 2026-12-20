import type { Group, Object3D, Vector3 } from 'three'

export interface ScreenLayout {
  portrait: boolean
  width: number
  height: number
  centers: [left: number, right: number]
  elevation: number
  depth: number
  tilt: number
  pixelWidth: number
  pixelHeight: number
}

export interface Limb {
  side: number
  upper: Group
  lower: Group
  upperLength: number
  lowerLength: number
  root: Vector3
}

export interface Leg extends Limb {
  shoe: Group
}

export interface Eye {
  root: Group
  pupil: Object3D
}

export interface Character {
  root: Group
  torso: Group
  body: Object3D
  head: Group
  mouth: Group
  brows: Object3D
  eyes: Eye[]
  arms: [right: Limb, left: Limb]
  legs: Leg[]
  guitar: Group
}
