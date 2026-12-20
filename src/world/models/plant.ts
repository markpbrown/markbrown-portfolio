import type { Block, Random, Vec3 } from '../core'
import { palette } from '../core'
import { WALL_Z } from './anchors'

const PLANT_X = 0.62
const PLANT_Z = WALL_Z + 0.72
const SOIL_Y = 0.5
const greens = [0x2f7a4d, 0x3f9a5f, 0x57b673]

const leafShape = [
  { share: 0.45, width: 0.09, tilt: 0.16 },
  { share: 0.35, width: 0.17, tilt: 0.55 },
  { share: 0.3, width: 0.1, tilt: 1.25 },
]

const createLeaf = (angle: number, length: number, spread: number, color: number): Block[] => {
  let reach = 0.05
  let height = SOIL_Y
  return leafShape.map(({ share, width, tilt }) => {
    const segment = length * share
    const lean = tilt * spread
    const middle = reach + (Math.sin(lean) * segment) / 2
    const at: Vec3 = [
      PLANT_X + Math.cos(angle) * middle,
      height + (Math.cos(lean) * segment) / 2,
      PLANT_Z + Math.sin(angle) * middle,
    ]
    reach += Math.sin(lean) * segment
    height += Math.cos(lean) * segment
    return { size: [0.045, segment + 0.03, width], color, at, turn: [0, -angle, -lean] }
  })
}

export const createPlant = (random: Random): Block[] => [
  { size: [0.34, 0.1, 0.34], color: palette.bone, at: [PLANT_X, 0.05, PLANT_Z] },
  { size: [0.42, 0.34, 0.42], color: palette.bone, at: [PLANT_X, 0.26, PLANT_Z] },
  { size: [0.52, 0.1, 0.52], color: palette.bone, at: [PLANT_X, 0.46, PLANT_Z] },
  { size: [0.42, 0.02, 0.42], color: 0x3a2a24, at: [PLANT_X, 0.515, PLANT_Z] },
  ...Array.from({ length: 9 }, (_, index) => {
    const inner = index > 5
    const angle = inner ? index * 2.1 + 0.5 : (index * Math.PI) / 3 + 0.25
    const length = random(0.8, 1) + (inner ? 0.2 : 0)
    return createLeaf(angle, length, inner ? 0.4 : 1, greens[index % greens.length])
  }).flat(),
]
