import { mix } from '../core'
import type { Vec3 } from '../core'
import { findSegment } from './keyframes'
import type { Pose, PoseName } from './types'

export const poses: Record<PoseName, Pose> = {
  stand: {
    hip: 0.86,
    lean: 0,
    rightHand: [-0.4, -0.12, 0.06],
    leftHand: [0.4, -0.12, 0.06],
    rightElbow: [-0.5, 0, -1],
    leftElbow: [0.5, 0, -1],
    foot: 0,
    sit: 0,
    guitar: 0,
    wave: 0,
    grin: 0.7,
  },
  wave: {
    hip: 0.86,
    lean: 0,
    rightHand: [-0.4, -0.12, 0.06],
    leftHand: [0.66, 0.98, 0.16],
    rightElbow: [-0.5, 0, -1],
    leftElbow: [1, -0.6, 0],
    foot: 0,
    sit: 0,
    guitar: 0,
    wave: 1,
    grin: 1,
  },
  type: {
    hip: 0.62,
    lean: 0.1,
    rightHand: [-0.17, 0.28, 0.6],
    leftHand: [0.17, 0.28, 0.6],
    rightElbow: [-0.8, -1, 0],
    leftElbow: [0.8, -1, 0],
    foot: 0.42,
    sit: 1,
    guitar: 0,
    wave: 0,
    grin: 0.5,
  },
  play: {
    hip: 0.84,
    lean: -0.04,
    rightHand: [-0.1, 0.27, 0.39],
    leftHand: [0.56, 0.42, 0.33],
    rightElbow: [-1, -0.1, -0.3],
    leftElbow: [0.5, -1, 0.1],
    foot: 0.04,
    sit: 0,
    guitar: 1,
    wave: 0,
    grin: 1,
  },
}

const poseKeys: [time: number, name: PoseName][] = [
  [0, 'wave'],
  [0.05, 'wave'],
  [0.16, 'stand'],
  [0.5, 'stand'],
  [0.7, 'type'],
  [3.34, 'type'],
  [3.5, 'stand'],
  [3.84, 'stand'],
  [3.96, 'play'],
  [4.2, 'play'],
  [4.34, 'stand'],
  [4.5, 'stand'],
  [4.7, 'wave'],
  [5, 'wave'],
]

const mixVector = (from: Vec3, to: Vec3, amount: number): Vec3 => [
  mix(from[0], to[0], amount),
  mix(from[1], to[1], amount),
  mix(from[2], to[2], amount),
]

export const mixPoses = (from: Pose, to: Pose, amount: number): Pose => ({
  hip: mix(from.hip, to.hip, amount),
  lean: mix(from.lean, to.lean, amount),
  rightHand: mixVector(from.rightHand, to.rightHand, amount),
  leftHand: mixVector(from.leftHand, to.leftHand, amount),
  rightElbow: mixVector(from.rightElbow, to.rightElbow, amount),
  leftElbow: mixVector(from.leftElbow, to.leftElbow, amount),
  foot: mix(from.foot, to.foot, amount),
  sit: mix(from.sit, to.sit, amount),
  guitar: mix(from.guitar, to.guitar, amount),
  wave: mix(from.wave, to.wave, amount),
  grin: mix(from.grin, to.grin, amount),
})

export const samplePose = (time: number): Pose => {
  const { from, to, amount } = findSegment(poseKeys, time)
  return mixPoses(poses[from[1]], poses[to[1]], amount)
}
