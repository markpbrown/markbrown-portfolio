import { Group, Vector3 } from 'three'
import { createBlocks, palette } from '../core'
import type { Block, Vec3 } from '../core'
import { createGuitar } from './guitar'
import type { Character, Eye, Leg, Limb } from './types'

const look = {
  skin: 0xe3ab8f,
  nose: 0xd2937a,
  hair: 0x4a3122,
  hairLight: 0x634431,
  brow: 0x3d291d,
  hoodie: 0x1d3263,
  hoodieTrim: 0x16264d,
  hoodiePocket: 0x182a55,
  hood: 0x23396e,
  drawstring: 0x111d3c,
  trousers: 0x1b1c22,
  shoes: 0x8b8e95,
  mouth: 0x5b2a2c,
  teeth: 0xfaf6ee,
} as const

const sides = [-1, 1] as const

const torsoBlocks: Block[] = [
  { size: [0.56, 0.66, 0.34], color: look.hoodie, at: [0, 0.33, 0] },
  { size: [0.58, 0.1, 0.36], color: look.hoodieTrim, at: [0, 0.03, 0] },
  { size: [0.36, 0.2, 0.02], color: look.hoodiePocket, at: [0, 0.2, 0.175] },
  { size: [0.4, 0.2, 0.14], color: look.hood, at: [0, 0.66, -0.14] },
  { size: [0.03, 0.18, 0.02], color: look.drawstring, at: [-0.07, 0.54, 0.18] },
  { size: [0.03, 0.18, 0.02], color: look.drawstring, at: [0.07, 0.54, 0.18] },
  { size: [0.2, 0.1, 0.18], color: look.skin, at: [0, 0.69, 0] },
]

const hairTufts: [at: Vec3, size: Vec3, turn: number][] = [
  [[-0.17, 0.62, 0.15], [0.16, 0.15, 0.2], 0.2],
  [[-0.05, 0.68, 0.15], [0.17, 0.2, 0.22], -0.12],
  [[0.08, 0.72, 0.14], [0.18, 0.2, 0.22], -0.28],
  [[0.2, 0.67, 0.11], [0.14, 0.18, 0.24], -0.5],
  [[-0.1, 0.69, -0.06], [0.22, 0.18, 0.24], -0.08],
  [[0.1, 0.72, -0.06], [0.22, 0.18, 0.24], -0.25],
  [[0, 0.62, -0.2], [0.34, 0.16, 0.14], -0.1],
  [[-0.235, 0.67, 0.12], [0.07, 0.07, 0.1], 0.5],
  [[0.26, 0.56, 0.06], [0.07, 0.14, 0.2], -0.25],
]

const headBlocks: Block[] = [
  { size: [0.43, 0.48, 0.43], color: look.skin, at: [0, 0.27, 0] },
  { size: [0.35, 0.08, 0.38], color: look.skin, at: [0, 0.01, 0.01] },
  { size: [0.06, 0.08, 0.04], color: look.nose, at: [0, 0.26, 0.23] },
  { size: [0.09, 0.06, 0.07], color: look.nose, at: [0, 0.205, 0.24] },
  { size: [0.47, 0.16, 0.46], color: look.hair, at: [0, 0.56, -0.02] },
  { size: [0.47, 0.36, 0.14], color: look.hair, at: [0, 0.39, -0.18] },
  ...sides.flatMap((side): Block[] => [
    { size: [0.05, 0.12, 0.1], color: look.skin, at: [side * 0.235, 0.25, -0.01] },
    { size: [0.04, 0.24, 0.3], color: look.hair, at: [side * 0.225, 0.45, -0.04] },
    { size: [0.035, 0.12, 0.08], color: look.hair, at: [side * 0.222, 0.31, 0.06] },
  ]),
  ...hairTufts.map(([at, size, turn], index): Block => ({
    size,
    color: index % 2 ? look.hairLight : look.hair,
    at,
    turn: [0, 0, turn],
  })),
]

const mouthBlocks: Block[] = [
  { size: [0.22, 0.075, 0.012], color: look.mouth, at: [0, 0, 0], glow: true },
  { size: [0.2, 0.044, 0.016], color: look.teeth, at: [0, 0.014, 0.002] },
  ...sides.map((side): Block => ({
    size: [0.028, 0.042, 0.014],
    color: look.mouth,
    at: [side * 0.122, 0.032, 0],
    glow: true,
  })),
]

const createEye = (side: number): Eye => {
  const root = createBlocks([
    { size: [0.1, 0.066, 0.012], color: 0xf6f2ec, at: [0, 0, 0] },
    { size: [0.1, 0.01, 0.016], color: 0x6b4634, at: [0, 0.036, 0.002] },
  ])
  root.position.set(side * 0.105, 0.31, 0.217)
  const pupil = createBlocks([
    { size: [0.054, 0.062, 0.014], color: 0x2c211b, at: [0, 0, 0], glow: true },
  ])
  root.add(pupil)
  return { root, pupil }
}

const segment = (length: number, width: number, color: number): Block => ({
  size: [width, length + 0.04, width * 1.05],
  color,
  at: [0, -length / 2, 0],
})

const createArm = (side: number): Limb => ({
  side,
  upper: createBlocks([segment(0.34, 0.17, look.hoodie)]),
  lower: createBlocks([
    segment(0.33, 0.15, look.hoodie),
    { size: [0.17, 0.05, 0.17], color: look.hoodieTrim, at: [0, -0.3, 0] },
    { size: [0.13, 0.15, 0.12], color: look.skin, at: [0, -0.4, 0] },
  ]),
  upperLength: 0.34,
  lowerLength: 0.4,
  root: new Vector3(side * 0.34, 0.58, 0),
})

const createLeg = (side: number): Leg => ({
  side,
  upper: createBlocks([segment(0.43, 0.2, look.trousers)]),
  lower: createBlocks([segment(0.4, 0.18, look.trousers)]),
  shoe: createBlocks([{ size: [0.2, 0.12, 0.36], color: look.shoes, at: [0, 0.06, 0.06] }]),
  upperLength: 0.43,
  lowerLength: 0.4,
  root: new Vector3(),
})

const createPlayedGuitar = () => {
  const root = new Group()
  const guitar = createGuitar()
  guitar.position.set(-0.1, 0.16, 0.295)
  guitar.rotation.z = 0.36
  root.add(
    guitar,
    createBlocks([
      {
        size: [0.075, 0.34, 0.39],
        color: palette.shelf,
        at: [0.185, 0.53, 0],
        turn: [0, 0, -0.06],
      },
    ]),
  )
  return root
}

export const createCharacter = (): Character => {
  const root = new Group()
  const torso = new Group()
  const body = createBlocks(torsoBlocks)
  const head = createBlocks(headBlocks)
  const mouth = createBlocks(mouthBlocks)
  const brows = createBlocks(
    sides.map((side): Block => ({
      size: [0.135, 0.03, 0.03],
      color: look.brow,
      at: [side * 0.108, 0, 0.22],
    })),
  )
  const eyes = sides.map(createEye)
  const arms: Character['arms'] = [createArm(-1), createArm(1)]
  const legs = sides.map(createLeg)
  const guitar = createPlayedGuitar()

  root.scale.setScalar(1.14)
  head.position.y = 0.72
  mouth.position.set(0, 0.105, 0.217)
  head.add(mouth, brows, ...eyes.map((eye) => eye.root))
  torso.add(body, head, guitar, ...arms.flatMap((arm) => [arm.upper, arm.lower]))
  root.add(torso, ...legs.flatMap((leg) => [leg.upper, leg.lower, leg.shoe]))

  return { root, torso, body, head, mouth, brows, eyes, arms, legs, guitar }
}
