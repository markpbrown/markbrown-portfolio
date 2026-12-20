import { Group, Mesh, MeshBasicMaterial, MeshLambertMaterial, PlaneGeometry } from 'three'
import { createBlocks, paintTexture, palette } from '../core'
import type { Block, Random } from '../core'
import { WALL_Z } from './anchors'
import { createPlant } from './plant'
import { createWindow } from './window'

const shell = (): Block[] => [
  { size: [14, 0.2, 13], color: 0x4b3a35, at: [0, -0.1, 1] },
  ...Array.from({ length: 16 }, (_, index): Block => ({
    size: [0.03, 0.02, 13],
    color: 0x33282a,
    at: [-6.6 + index * 0.88, 0.005, 1],
  })),
  { size: [14, 5.6, 0.2], color: 0x3d4a66, at: [0, 2.8, WALL_Z - 0.1] },
  { size: [14, 0.28, 0.08], color: 0x26304a, at: [0, 0.14, WALL_Z + 0.03] },
  { size: [0.2, 5.6, 12], color: 0x35415c, at: [-6.6, 2.8, 1] },
  { size: [0.2, 5.6, 12], color: 0x35415c, at: [6.6, 2.8, 1] },
  { size: [0.08, 0.28, 12], color: 0x26304a, at: [-6.47, 0.14, 1] },
  { size: [5, 0.04, 3.4], color: palette.rug, at: [-2.6, 0.03, -0.9] },
  { size: [4.6, 0.045, 3], color: palette.rugTrim, at: [-2.6, 0.032, -0.9] },
  { size: [4, 0.05, 2.4], color: palette.rug, at: [-2.6, 0.034, -0.9] },
]

const createNeonSign = () => {
  const material = new MeshBasicMaterial({
    map: paintTexture(150, 60, (context, width) => {
      context.font = '72px "Jersey 10"'
      context.textAlign = 'center'
      context.fillStyle = '#fff'
      context.fillText('</>', width / 2, 52)
    }),
    alphaTest: 0.5,
    color: palette.neon,
  })
  const root = new Mesh(new PlaneGeometry(2.1, 0.84), material)
  root.position.set(3.2, 3.75, WALL_Z + 0.06)
  return { root, material }
}

const createWhiteboard = () => {
  const map = paintTexture(136, 92, (context, width, height) => {
    const fill = (color: string, x: number, y: number, w: number, h: number) => {
      context.fillStyle = color
      context.fillRect(x, y, w, h)
    }
    fill('#eef1ea', 0, 0, width, height)
    context.strokeStyle = '#2f5bd0'
    context.lineWidth = 2
    for (const [x, y] of [
      [10, 12],
      [54, 12],
      [98, 12],
      [54, 54],
    ]) {
      context.strokeRect(x, y, 28, 18)
    }
    context.beginPath()
    context.moveTo(38, 21)
    context.lineTo(54, 21)
    context.moveTo(82, 21)
    context.lineTo(98, 21)
    context.moveTo(68, 30)
    context.lineTo(68, 54)
    context.stroke()
    fill('#ffcf3f', 10, 48, 16, 16)
    fill('#ff8f7a', 28, 52, 16, 16)
    fill('#7fe0a8', 14, 68, 16, 16)
    fill('#cc3333', 94, 60, 30, 3)
    fill('#cc3333', 94, 67, 22, 3)
    fill('#cc3333', 94, 74, 26, 3)
  })
  const board = new Mesh(new PlaneGeometry(1.7, 1.15), new MeshLambertMaterial({ map }))
  board.position.set(5.35, 2.95, WALL_Z + 0.06)
  board.receiveShadow = true
  return board
}

const shelves = (random: Random): Block[] => {
  const bookColors = [0xb4452d, 0x2f6f8f, 0xe0b04a, 0x4c8c63, 0xd9d3c2, 0x6b5aa8]
  return [
    { y: 2.35, books: 9 },
    { y: 3.25, books: 7 },
  ].flatMap(({ y, books }) => {
    const blocks: Block[] = [
      { size: [2, 0.09, 0.42], color: palette.shelf, at: [-4.55, y, WALL_Z + 0.24] },
    ]
    let x = -5.45
    for (let index = 0; index < books; index++) {
      const width = random(0.1, 0.17)
      const height = random(0.38, 0.6)
      blocks.push({
        size: [width, height, 0.3],
        color: bookColors[Math.floor(random(0, 6))],
        at: [x + width / 2, y + 0.05 + height / 2, WALL_Z + 0.24],
      })
      x += width + 0.02
    }
    blocks.push({
      size: [0.28, 0.3, 0.26],
      color: 0x35a06a,
      at: [-3.75, y + 0.2, WALL_Z + 0.24],
    })
    return blocks
  })
}

export const createRoom = (random: Random) => {
  const root = new Group()
  const view = createWindow(random)
  const neon = createNeonSign()
  root.add(
    view.root,
    neon.root,
    createWhiteboard(),
    createBlocks([...shell(), ...shelves(random), ...createPlant(random)]),
  )
  return { root, view, neon: neon.material }
}
