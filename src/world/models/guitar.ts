import { createBlocks, palette } from '../core'
import type { Block, Outline, Vec3 } from '../core'

const SCALE = 0.00145
const CENTER = 77
const SCALE_LENGTH = 648

const paint = {
  body: 0x3a2480,
  guard: 0x14141a,
  edge: 0xf4f2ee,
  black: 0x1d1e25,
  pole: 0xaab0bc,
  cream: 0xece2c4,
  chrome: 0xc9ced8,
  saddle: 0x6d7380,
  maple: 0xdb9f5c,
  fret: 0x8e8a84,
  headstock: 0xe2ad6c,
} as const

const body: Outline = [
  [-40, 165],
  [9, 159],
  [63, 141],
  [118, 122],
  [167, 114],
  [208, 120],
  [255, 131],
  [291, 131],
  [319, 117],
  [330, 100],
  [324, 86],
  [300, 80],
  [274, 70],
  [259, 51],
  [255, 28],
  [217, -32],
  [209, -53],
  [217, -83],
  [239, -100],
  [263, -107],
  [274, -121],
  [265, -137],
  [241, -141],
  [205, -137],
  [169, -128],
  [127, -125],
  [86, -135],
  [45, -153],
  [-2, -169],
  [-49, -176],
  [-90, -160],
  [-128, -128],
  [-150, -70],
  [-156, 0],
  [-152, 55],
  [-130, 108],
  [-90, 148],
]

const guard: Outline = [
  [231, 51],
  [231, 30],
  [198, 24],
  [200, -31],
  [209, -71],
  [226, -99],
  [253, -111],
  [267, -119],
  [259, -126],
  [229, -125],
  [192, -114],
  [162, -105],
  [126, -106],
  [85, -116],
  [44, -132],
  [9, -146],
  [-27, -153],
  [-42, -148],
  [-42, -134],
  [-25, -109],
  [-7, -84],
  [-1, -57],
  [5, -33],
  [7, 39],
  [0, 51],
  [6, 66],
  [31, 77],
  [61, 74],
  [98, 63],
  [141, 50],
  [177, 45],
  [212, 50],
]

const headstock: Outline = [
  [648, 22],
  [664, 25],
  [695, 20],
  [732, 10],
  [773, -3],
  [814, -16],
  [832, -28],
  [835, -45],
  [818, -58],
  [794, -61],
  [768, -54],
  [739, -42],
  [715, -42],
  [697, -50],
  [684, -50],
  [670, -36],
  [656, -24],
  [648, -22],
]

const part = (size: Vec3, color: number, at: Vec3, turn = 0): Block => ({
  size: [size[0] * SCALE, size[1] * SCALE, size[2]],
  color,
  at: [(at[0] - CENTER) * SCALE, at[1] * SCALE, at[2]],
  turn: [0, 0, turn],
})

interface SliceOptions {
  step: number
  snap: number
  thickness: number
  color: number
  depth: number
  padding?: number
}

const slice = (outline: Outline, options: SliceOptions) => {
  const { step, snap, thickness, color, depth, padding = 0 } = options
  const xs = outline.map(([x]) => x)
  const start = Math.min(...xs)
  const length = Math.max(...xs) - start
  const columns = Math.round(length / step)
  const width = length / columns

  return Array.from({ length: columns }, (_, column) => {
    const x = start + width * (column + 0.5)
    const crossings = outline
      .flatMap(([fromX, fromY], index) => {
        const [toX, toY] = outline[(index + 1) % outline.length]
        return fromX > x === toX > x ? [] : [fromY + ((x - fromX) / (toX - fromX)) * (toY - fromY)]
      })
      .sort((a, b) => a - b)

    const blocks: Block[] = []
    for (let index = 0; index + 1 < crossings.length; index += 2) {
      const low = Math.round(crossings[index] / snap) * snap
      const high = Math.round(crossings[index + 1] / snap) * snap
      if (high > low) {
        blocks.push(
          part([width + 0.5 + padding, high - low + padding, thickness], color, [
            x,
            (low + high) / 2,
            depth,
          ]),
        )
      }
    }
    return blocks
  }).flat()
}

const coil = (x: number, width: number, color: number, turn = 0) => [
  part([width, 84, 0.02], color, [x, 0, 0.058], turn),
  ...Array.from({ length: 6 }, (_, index) => {
    const y = 26 - index * 10.4
    const pole = color === paint.cream ? paint.saddle : paint.pole
    return part([6, 6, 0.004], pole, [x - Math.tan(turn) * y, y, 0.07])
  }),
]

const knobs = (
  [
    [36, -64],
    [14, -98],
    [-17, -130],
  ] as Outline
).flatMap(([x, y]) => [
  part([25, 25, 0.026], paint.black, [x, y, 0.064]),
  part([4, 11, 0.004], paint.edge, [x, y + 5, 0.079]),
])

const hardware = [
  part([6, 32, 0.012], paint.chrome, [62, -103, 0.06], 0.5),
  part([46, 80, 0.024], paint.chrome, [-14, 0, 0.052]),
  part([14, 80, 0.012], paint.saddle, [-4, 0, 0.066]),
  part([58, 26, 0.014], paint.chrome, [-74, -96, 0.044], -0.62),
  part([16, 14, 0.006], paint.black, [-74, -96, 0.053], -0.62),
]

const fretPosition = (fret: number) => SCALE_LENGTH / 2 ** (fret / 12)

const neck = [
  part([464, 52, 0.045], paint.maple, [416, 0, 0.045]),
  ...[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 14, 16, 18, 20].map((fret) =>
    part([4, 52, 0.005], paint.fret, [fretPosition(fret), 0, 0.0685]),
  ),
  ...[3, 5, 7, 9, 12, 15, 17, 19].flatMap((fret) => {
    const x = (fretPosition(fret) + fretPosition(fret - 1)) / 2
    return (fret === 12 ? [-13, 13] : [0]).map((y) =>
      part([10, 10, 0.005], paint.guard, [x, y, 0.0685]),
    )
  }),
  part([7, 50, 0.014], paint.edge, [650, 0, 0.068]),
]

const strings = Array.from({ length: 6 }, (_, index) => {
  const x = 676 + index * 25
  const edge = 24 - 0.27 * (x - 664)
  return [
    part([8, 18, 0.02], paint.chrome, [x, edge + 6, 0.02]),
    part([15, 15, 0.034], paint.chrome, [x, edge + 19, 0.02]),
    part([9, 9, 0.02], paint.chrome, [x, edge - 9, 0.052]),
    part([664, 3.2, 0.004], paint.chrome, [316, 21 - index * 8.4, 0.079]),
  ]
}).flat()

const guitar: Block[] = [
  ...slice(body, { step: 22, snap: 11, thickness: 0.08, color: paint.body, depth: 0 }),
  ...slice(guard, {
    step: 18,
    snap: 9,
    thickness: 0.01,
    color: paint.edge,
    depth: 0.042,
    padding: 9,
  }),
  ...slice(guard, { step: 18, snap: 9, thickness: 0.016, color: paint.guard, depth: 0.045 }),
  ...coil(172, 20, paint.black),
  ...coil(108, 20, paint.black),
  ...coil(59, 19, paint.black, -0.12),
  ...coil(37, 19, paint.cream, -0.12),
  ...knobs,
  ...hardware,
  ...neck,
  ...slice(headstock, {
    step: 16,
    snap: 8,
    thickness: 0.04,
    color: paint.headstock,
    depth: 0.025,
  }),
  ...strings,
]

export const createGuitar = () => createBlocks(guitar)

export const createGuitarStand = () => {
  const root = createBlocks([
    { size: [0.5, 0.05, 0.3], color: palette.black, at: [0, 0.05, 0] },
    { size: [0.05, 0.9, 0.05], color: palette.black, at: [0, 0.45, -0.1] },
    { size: [0.3, 0.05, 0.22], color: palette.black, at: [0, 0.3, 0.02] },
  ])
  root.position.set(-3.6, 0, -2.35)
  const resting = createGuitar()
  resting.rotation.z = Math.PI / 2
  resting.position.set(0, 0.72, 0.06)
  root.add(resting)
  return { root, resting }
}

export const createAmp = () => {
  const amp = createBlocks([
    { size: [1.5, 1.15, 0.7], color: palette.coal, at: [0, 0.6, 0] },
    { size: [1.36, 0.78, 0.04], color: palette.grille, at: [0, 0.48, 0.35] },
    { size: [1.36, 0.2, 0.04], color: palette.bone, at: [0, 1.03, 0.35] },
    ...Array.from({ length: 6 }, (_, index): Block => ({
      size: [0.07, 0.07, 0.05],
      color: palette.black,
      at: [-0.5 + index * 0.18, 1.03, 0.38],
    })),
    { size: [0.07, 0.07, 0.05], color: 0xff5a3c, at: [0.56, 1.03, 0.38], glow: true },
    { size: [1.3, 0.8, 0.6], color: palette.coal, at: [0, 1.6, 0] },
    { size: [1.16, 0.6, 0.04], color: palette.grille, at: [0, 1.6, 0.3] },
  ])
  amp.position.set(-4.7, 0, -2.7)
  amp.rotation.y = 0.25
  return amp
}
