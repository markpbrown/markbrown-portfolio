import { Vector3 } from 'three'
import { approach, clamp, mix } from '../core'
import type { Character, Limb } from '../models'
import type { Frame } from './types'

const down = new Vector3(0, -1, 0)
const direction = new Vector3()
const bend = new Vector3()
const joint = new Vector3()
const tip = new Vector3()
const aim = new Vector3()
const target = new Vector3()
const pole = new Vector3()

const HOP_DURATION = 0.45

const reach = (limb: Limb) => {
  const { upperLength, lowerLength, root, upper, lower } = limb
  direction.copy(target).sub(root)
  const distance = clamp(direction.length(), 0.06, upperLength + lowerLength - 0.004)
  direction.normalize()
  const along = (upperLength ** 2 - lowerLength ** 2 + distance ** 2) / (2 * distance)
  const height = Math.sqrt(Math.max(0, upperLength ** 2 - along ** 2))
  bend.copy(pole).addScaledVector(direction, -pole.dot(direction)).normalize()
  joint.copy(root).addScaledVector(direction, along).addScaledVector(bend, height)
  tip.copy(root).addScaledVector(direction, distance)
  upper.position.copy(root)
  upper.quaternion.setFromUnitVectors(down, aim.copy(joint).sub(root).normalize())
  lower.position.copy(joint)
  lower.quaternion.setFromUnitVectors(down, aim.copy(tip).sub(joint).normalize())
}

export const createCharacterAnimator = (character: Character) => {
  const gaze = { x: 0, y: 0 }

  return ({ state, time, delta, live, pointer, hop }: Frame) => {
    const { root, torso, head, body, mouth, brows, eyes, arms, legs, guitar } = character
    const { character: place, pose, walk, stride, pointOfView, guitarInHands } = state
    const swing = Math.sin(stride) * walk
    const typing = live * pose.sit
    const strumming = live * pose.guitar
    const beat = strumming * Math.abs(Math.sin(time * 4.4))
    const jump =
      live && hop < HOP_DURATION && pose.sit < 0.1
        ? Math.sin((hop / HOP_DURATION) * Math.PI) * 0.18
        : 0

    root.position.set(place.x, jump, place.z)
    root.rotation.y = place.yaw
    torso.position.y =
      pose.hip +
      live * Math.sin(time * 2.2) * 0.006 +
      walk * Math.abs(Math.sin(stride)) * 0.03 -
      beat * 0.03
    torso.rotation.set(
      pose.lean + beat * 0.03,
      pose.guitar * -0.12,
      strumming * Math.sin(time * 2.2) * 0.05,
    )

    const [rightArm, leftArm] = arms
    target.fromArray(pose.rightHand)
    target.x += typing * Math.sin(time * 3.1) * 0.05
    target.y +=
      Math.abs(swing) * 0.04 +
      typing * Math.max(0, Math.sin(time * 15)) * 0.05 +
      strumming * Math.sin(time * 8.8) * 0.09
    target.z -= swing * 0.26
    pole.fromArray(pose.rightElbow)
    reach(rightArm)

    const waving = live * Math.sin(time * 7) * 0.15 * pose.wave
    target.fromArray(pose.leftHand)
    target.x +=
      waving + typing * Math.sin(time * 2.7 + 1) * 0.05 + strumming * Math.sin(time * 1.1) * 0.09
    target.y +=
      Math.abs(swing) * 0.04 +
      typing * Math.max(0, Math.sin(time * 17 + 2)) * 0.05 -
      Math.abs(waving) * 0.25 +
      strumming * Math.sin(time * 1.1) * 0.034
    target.z += swing * 0.26
    pole.fromArray(pose.leftElbow)
    reach(leftArm)

    for (const leg of legs) {
      const lift = Math.max(0, Math.cos(stride) * leg.side) * walk * 0.13
      leg.root.set(leg.side * 0.14, torso.position.y, 0)
      target.set(
        leg.side * mix(0.15, 0.2, pose.guitar),
        0.09 + lift,
        pose.foot + leg.side * swing * 0.34,
      )
      pole.set(leg.side * 0.1, 0, 1)
      reach(leg)
      leg.shoe.position.set(target.x, target.y - 0.09, target.z)
      leg.shoe.rotation.y = leg.side * 0.14
    }

    const attention = (1 - pose.sit) * (1 - walk) * (1 - pose.guitar * 0.8)
    const turnSpeed = approach(7, delta)
    gaze.x = mix(gaze.x, pointer.x * 0.5 * attention, turnSpeed)
    gaze.y = mix(gaze.y, -pointer.y * 0.25 * attention, turnSpeed)
    head.rotation.set(
      gaze.y * live + pose.sit * 0.06 + beat * 0.12,
      gaze.x * live + typing * Math.sin(time * 0.5) * 0.28,
      pose.wave * 0.07 + live * Math.sin(time * 1.3) * 0.015 + pose.guitar * 0.08,
    )

    const openness = live && time % 3.7 < 0.11 ? 0.12 : 1
    for (const eye of eyes) {
      eye.root.scale.y = openness
      eye.pupil.position.set(pointer.x * 0.022 * attention, pointer.y * 0.012 * attention, 0.005)
    }
    brows.position.y = 0.385 + pose.wave * 0.02
    mouth.scale.set(mix(0.8, 1.12, pose.grin), mix(0.55, 1.15, pose.grin), 1)

    const bodyVisible = !pointOfView
    body.visible = bodyVisible
    head.visible = bodyVisible
    for (const arm of arms) arm.upper.visible = bodyVisible
    for (const leg of legs) {
      leg.upper.visible = bodyVisible
      leg.lower.visible = bodyVisible
      leg.shoe.visible = bodyVisible
    }
    guitar.visible = guitarInHands
  }
}
