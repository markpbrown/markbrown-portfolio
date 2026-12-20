import { bell, mix, mixAngle, smooth } from '../core'
import { mixPoses, poses } from '../timeline'
import type { Placement } from '../timeline'
import type { SceneState } from './types'

const WALKING_DISTANCE = 0.5
const STRIDE_PER_METRE = 3.2
const FULL_ARC_DISTANCE = 6
const ARC = { rise: 0.3, retreat: 1.5 }
const HEAD_ABOVE_HIP = 0.95
const FOLLOW_WALKER = 0.85
const INSIDE_HEAD = 1.5

const mixPlacement = (from: Placement, to: Placement, amount: number): Placement => ({
  x: mix(from.x, to.x, amount),
  z: mix(from.z, to.z, amount),
  yaw: mixAngle(from.yaw, to.yaw, amount),
})

const walkBetween = (from: Placement, to: Placement, amount: number): Placement => {
  const heading = Math.atan2(to.x - from.x, to.z - from.z)
  const setOff = mixAngle(from.yaw, heading, smooth(0, 0.2, amount))
  return {
    ...mixPlacement(from, to, smooth(0.08, 0.86, amount)),
    yaw: mixAngle(setOff, to.yaw, smooth(0.7, 0.94, amount)),
  }
}

const mixShots = (from: number[], to: number[], amount: number) => {
  const eased = smooth(0, 1, amount)
  const shot = from.map((value, index) => mix(value, to[index], eased))
  const distance = Math.hypot(to[0] - from[0], to[2] - from[2])
  const arc = Math.sin(eased * Math.PI) * Math.min(1, distance / FULL_ARC_DISTANCE)
  shot[1] += arc * ARC.rise
  shot[2] += arc * ARC.retreat
  return shot
}

export const mixScenes = (from: SceneState, to: SceneState, amount: number): SceneState => {
  const distance = Math.hypot(to.character.x - from.character.x, to.character.z - from.character.z)
  const walking = distance > WALKING_DISTANCE
  const steady = smooth(0.05, 0.95, amount)
  const character = walking
    ? walkBetween(from.character, to.character, amount)
    : mixPlacement(from.character, to.character, steady)
  const pose = walking
    ? mixPoses(
        mixPoses(from.pose, poses.stand, smooth(0, 0.2, amount)),
        to.pose,
        smooth(0.76, 0.98, amount),
      )
    : mixPoses(from.pose, to.pose, steady)
  const shot = mixShots(from.shot, to.shot, amount)
  if (walking) {
    const follow = bell(0, 0.4, 0.6, 1, amount) * FOLLOW_WALKER
    shot[3] = mix(shot[3], character.x, follow)
  }
  const headHeight = pose.hip + HEAD_ABOVE_HIP
  return {
    character,
    chair: mixPlacement(
      from.chair,
      to.chair,
      to.pose.sit > from.pose.sit ? smooth(0.62, 0.9, amount) : smooth(0, 0.24, amount),
    ),
    pose,
    shot,
    lens: {
      zoom: mix(from.lens.zoom, to.lens.zoom, steady),
      shift: mix(from.lens.shift, to.lens.shift, steady),
    },
    hour: mix(from.hour, to.hour, steady),
    show: from.show * (1 - smooth(0, 0.25, amount)) + to.show * smooth(0.75, 1, amount),
    screens: from.screens * (1 - smooth(0, 0.12, amount)) + to.screens * smooth(0.88, 1, amount),
    sway: mix(from.sway, to.sway, steady),
    walk: walking ? bell(0.08, 0.2, 0.74, 0.86, amount) : 0,
    stride: from.stride + distance * STRIDE_PER_METRE * smooth(0.08, 0.86, amount),
    guitarInHands: (amount < 0.12 && from.guitarInHands) || (amount > 0.9 && to.guitarInHands),
    pointOfView:
      Math.hypot(shot[0] - character.x, shot[1] - headHeight, shot[2] - character.z) < INSIDE_HEAD,
  }
}
