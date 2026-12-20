import { DESK_X, STAGE_X, STAGE_Z } from '../models'
import { sampleKeyframes } from './keyframes'
import type { Keyframe, Placement } from './types'

const TURN = Math.PI * 2

const characterKeys: Keyframe[] = [
  [0, 1.25, 0.8, -0.12],
  [0.1, 1.25, 0.8, -0.12],
  [0.2, 1.45, 0.6, 2.5],
  [0.46, DESK_X, -2.3, 2.5],
  [0.56, DESK_X, -2.62, Math.PI],
  [3.4, DESK_X, -2.62, Math.PI],
  [3.5, DESK_X - 0.2, -2.45, 4.6],
  [3.82, -3.3, -1.85, 4.5],
  [3.95, STAGE_X, STAGE_Z, TURN + 0.2],
  [4.18, STAGE_X, STAGE_Z, TURN + 0.2],
  [4.34, -3.3, -1.85, 4.6],
  [4.52, STAGE_X, STAGE_Z, TURN + 0.16],
  [5, STAGE_X, STAGE_Z, TURN + 0.16],
]

const chairKeys: Keyframe[] = [
  [0, 4.55, -2.2, -0.7],
  [0.5, 4.55, -2.2, -0.7],
  [0.64, DESK_X, -2.5, 0],
  [3.38, DESK_X, -2.5, 0],
  [3.5, 4.4, -2.1, -0.8],
  [5, 4.4, -2.1, -0.8],
]

const samplePlacement = (keys: Keyframe[], time: number): Placement => {
  const [x, z, yaw] = sampleKeyframes(keys, time)
  return { x, z, yaw }
}

export const sampleCharacterPath = (time: number) => samplePlacement(characterKeys, time)

export const sampleChairPath = (time: number) => samplePlacement(chairKeys, time)
