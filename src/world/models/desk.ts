import { createBlocks, palette } from '../core'
import type { Block } from '../core'
import { DESK_X } from './anchors'

const keyboard = (): Block[] => [
  { size: [1.15, 0.05, 0.36], color: palette.coal, at: [0, 1.04, 0.38] },
  ...Array.from({ length: 52 }, (_, index): Block => {
    const row = Math.floor(index / 13)
    const column = index % 13
    return {
      size: [0.066, 0.03, 0.06],
      color: (row * column) % 7 === 3 ? 0xff8a5c : palette.key,
      at: [-0.5 + column * 0.083, 1.075, 0.25 + row * 0.082],
    }
  }),
]

const computer = (): Block[] => [
  { size: [0.5, 1.1, 1], color: palette.coal, at: [2.78, 0.55, 0.05] },
  { size: [0.04, 0.9, 0.8], color: palette.slate, at: [2.53, 0.55, 0.05] },
  ...[palette.violet, 0x4dc8ff, 0xff6ab0].map((color, index): Block => ({
    size: [0.3, 0.2, 0.03],
    color,
    at: [2.78, 0.28 + index * 0.28, 0.56],
    glow: true,
  })),
]

export const createDesk = () => {
  const desk = createBlocks([
    { size: [4.6, 0.1, 1.15], color: palette.desk, at: [0, 0.96, 0] },
    { size: [0.1, 0.94, 1], color: 0x2a2f3b, at: [-2.15, 0.47, 0] },
    { size: [0.1, 0.94, 1], color: 0x2a2f3b, at: [2.15, 0.47, 0] },
    { size: [4.4, 0.05, 0.05], color: palette.violet, at: [0, 0.89, 0.5], glow: true },
    { size: [0.14, 0.06, 0.22], color: palette.key, at: [0.82, 1.04, 0.4] },
    { size: [0.2, 0.24, 0.2], color: palette.rust, at: [-1.05, 1.13, 0.36] },
    { size: [0.05, 0.14, 0.1], color: palette.rust, at: [-1.18, 1.13, 0.36] },
    ...keyboard(),
    ...computer(),
  ])
  desk.position.set(DESK_X, 0, -3.95)
  return desk
}

export const createChair = () =>
  createBlocks([
    { size: [0.74, 0.12, 0.7], color: palette.slate, at: [0, 0.6, 0] },
    { size: [0.7, 0.95, 0.12], color: 0x2f3950, at: [0, 1.2, 0.36] },
    { size: [0.5, 0.18, 0.13], color: palette.rust, at: [0, 1.52, 0.35] },
    { size: [0.1, 0.5, 0.1], color: palette.steel, at: [0, 0.32, 0] },
    { size: [0.8, 0.06, 0.1], color: palette.steel, at: [0, 0.08, 0] },
    { size: [0.1, 0.06, 0.8], color: palette.steel, at: [0, 0.08, 0] },
    { size: [0.08, 0.06, 0.42], color: palette.black, at: [-0.4, 0.86, 0.06] },
    { size: [0.08, 0.06, 0.42], color: palette.black, at: [0.4, 0.86, 0.06] },
  ])
