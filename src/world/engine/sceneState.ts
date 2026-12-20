import { bell } from '../core'
import { sampleCharacterPath, sampleChairPath, sampleKeyframes, samplePose } from '../timeline'
import type { Keyframe } from '../timeline'
import { sampleLens } from './framing'
import type { Lens, SceneState } from './types'

const GUITAR_IN_HANDS = [3.84, 4.33] as const
const POINT_OF_VIEW = [1.62, 3.36] as const
const STRIDE_PER_CHAPTER = 46
const STEADY_SWAY = 0.2

const within = (value: number, [start, end]: readonly [number, number]) =>
  value > start && value < end

export const sampleScene = (position: number, shots: Keyframe[], lenses: Lens[]): SceneState => {
  const pointOfView = within(position, POINT_OF_VIEW)
  return {
    character: sampleCharacterPath(position),
    chair: sampleChairPath(position),
    pose: samplePose(position),
    shot: sampleKeyframes(shots, position),
    lens: sampleLens(lenses, position),
    hour: position,
    show: bell(3.8, 3.98, 4.16, 4.36, position),
    screens: bell(1.6, 1.8, 3.2, 3.34, position),
    sway: pointOfView ? STEADY_SWAY : 1,
    walk: Math.max(
      bell(0.16, 0.22, 0.42, 0.5, position),
      bell(3.46, 3.52, 3.78, 3.88, position),
      bell(4.19, 4.24, 4.46, 4.53, position) * 0.7,
    ),
    stride: position * STRIDE_PER_CHAPTER,
    guitarInHands: within(position, GUITAR_IN_HANDS),
    pointOfView,
  }
}
