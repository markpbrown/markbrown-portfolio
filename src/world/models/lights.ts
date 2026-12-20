import {
  AdditiveBlending,
  ConeGeometry,
  DoubleSide,
  Group,
  HemisphereLight,
  Mesh,
  MeshBasicMaterial,
  PointLight,
  SpotLight,
} from 'three'
import { createBlocks, mix, palette } from '../core'
import { DESK_X, STAGE_X } from './anchors'

const beamSetup: [x: number, color: number][] = [
  [-5.2, 0xff3d7a],
  [-2.9, 0xffc24d],
  [-0.6, 0x3da8ff],
]

const createBeam = ([x, color]: [x: number, color: number], coneGeometry: ConeGeometry) => {
  const lamp = new SpotLight(color, 0, 16, 0.34, 0.6, 1)
  lamp.position.set(x, 5.2, -3.4)
  lamp.target.position.set(mix(x, STAGE_X, 0.5), 0, -0.6)
  const haze = new MeshBasicMaterial({
    color,
    transparent: true,
    opacity: 0,
    blending: AdditiveBlending,
    depthWrite: false,
    side: DoubleSide,
  })
  const cone = new Mesh(coneGeometry, haze)
  cone.position.copy(lamp.position)
  cone.rotation.x = -0.1
  const can = createBlocks([{ size: [0.34, 0.4, 0.34], color: palette.black, at: [x, 5.1, -3.4] }])
  return { x, lamp, haze, cone, can }
}

export const createLights = (shadowSize: number) => {
  const root = new Group()
  const ambient = new HemisphereLight(0xffffff, 0x333344, 1)
  const key = new SpotLight(0xffffff, 200, 18, 0.75, 0.5, 1.2)
  key.castShadow = true
  key.shadow.mapSize.set(shadowSize, shadowSize)
  key.shadow.bias = -0.003
  key.shadow.camera.near = 1
  const screenGlow = new PointLight(0x7fb8ff, 0, 7, 1.3)
  screenGlow.position.set(DESK_X, 1.9, -3.3)
  const sign = new PointLight(palette.neon, 8, 7, 1.5)
  sign.position.set(DESK_X, 3.6, -4.3)

  const coneGeometry = new ConeGeometry(1.15, 5.6, 12, 1, true)
  coneGeometry.translate(0, -2.8, 0)
  const beams = beamSetup.map((setup) => createBeam(setup, coneGeometry))

  root.add(
    ambient,
    key,
    key.target,
    screenGlow,
    sign,
    ...beams.flatMap((beam) => [beam.lamp, beam.lamp.target, beam.cone, beam.can]),
  )
  return { root, ambient, key, screenGlow, sign, beams }
}
