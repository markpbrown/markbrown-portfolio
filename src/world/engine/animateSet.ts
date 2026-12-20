import { mix, palette, smooth } from '../core'
import { STAGE_X } from '../models'
import type { createCrowd, createLights, createRoom } from '../models'
import { sampleMood } from '../timeline'
import type { Frame } from './types'

const MOON_X = 0.22

interface SetPieces {
  room: ReturnType<typeof createRoom>
  lights: ReturnType<typeof createLights>
  crowd: ReturnType<typeof createCrowd>
}

export const createSetAnimator =
  ({ room, lights, crowd }: SetPieces) =>
  ({ state, time, live }: Frame) => {
    const { hour, show, character: focus } = state
    const { levels, colors } = sampleMood(hour)
    const { ambient, key, screenGlow, sign, beams } = lights
    const { materials, sun, moon, clouds } = room.view

    ambient.intensity = levels.ambient
    ambient.color.copy(colors.ambient)
    ambient.groundColor.copy(colors.ambient).multiplyScalar(0.35)
    key.intensity = levels.key
    key.color.copy(colors.key)
    key.position.set(focus.x + mix(2.2, 1.4, smooth(3.5, 4, hour)), 5, focus.z + 4.4)
    key.target.position.set(focus.x, 0.9, focus.z)
    screenGlow.intensity = levels.screen * (1 + live * Math.sin(time * 6) * 0.03)
    sign.intensity = levels.sign
    room.neon.color.set(palette.neon).multiplyScalar(levels.sign / 10 + 0.12)

    materials.sky.color.copy(colors.sky)
    materials.towers.color.copy(colors.towers)
    materials.windows.color.copy(colors.windows)
    materials.clouds.color.copy(colors.clouds)
    materials.clouds.opacity = levels.clouds
    materials.stars.opacity = levels.stars * (1 - live * 0.15 * (1 + Math.sin(time * 2)))
    sun.material.color.copy(colors.sun)
    sun.position.set(levels.sunX, levels.sunY, sun.position.z)
    moon.position.set(MOON_X, levels.moonY, moon.position.z)
    clouds.position.x = live * Math.sin(time * 0.12) * 0.16

    beams.forEach((beam, index) => {
      const sweep = live * Math.sin(time * 0.9 + index * 2) * 0.22
      const strength = show * (1 + live * Math.sin(time * 4.4 + index) * 0.15)
      const aim = mix(beam.x, STAGE_X, 0.5) + sweep * 3
      beam.lamp.intensity = strength * 95
      beam.lamp.target.position.x = aim
      beam.haze.opacity = strength * 0.13
      beam.cone.rotation.z = (aim - beam.x) / 5.2
      beam.cone.visible = show > 0.01
      beam.can.visible = show > 0.01
    })
    crowd.update(show, time, live)
  }
