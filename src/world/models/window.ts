import { CircleGeometry, Group, Mesh, MeshBasicMaterial } from 'three'
import { createBlockMesh, createBlocks, palette } from '../core'
import type { Block, Random } from '../core'
import { WALL_Z } from './anchors'

const pane = { width: 2.66, height: 1.96, border: 0.12 }

const frame = (): Block[] => {
  const { width, height, border } = pane
  const sideX = (width + border) / 2
  const edgeY = (height + border) / 2
  const bar = { color: palette.bone }
  return [
    { ...bar, size: [border, height + border * 2, 0.2], at: [-sideX, 0, 0.07] },
    { ...bar, size: [border, height + border * 2, 0.2], at: [sideX, 0, 0.07] },
    { ...bar, size: [width, border, 0.2], at: [0, edgeY, 0.07] },
    { ...bar, size: [width, border, 0.2], at: [0, -edgeY, 0.07] },
    { ...bar, size: [0.07, height, 0.08], at: [0, 0, 0.13] },
    { ...bar, size: [width, 0.07, 0.08], at: [0, 0.1, 0.13] },
    { ...bar, size: [3.1, 0.12, 0.3], at: [0, -1.12, 0.14] },
  ]
}

const createSkyline = (random: Random) => {
  const towers: Block[] = []
  const windows: Block[] = []
  let x = -1.3
  while (x < 1.2) {
    const width = random(0.22, 0.42)
    const height = random(0.45, 1.2)
    const visibleWidth = Math.min(width, 1.32 - x)
    towers.push({
      size: [visibleWidth, height, 0.02],
      color: 0xffffff,
      at: [x + visibleWidth / 2, -0.98 + height / 2, 0.11],
    })
    for (let column = 0; column < 3; column++) {
      for (let row = 0; row < 5; row++) {
        if (row * 0.2 < height - 0.2 && random() < 0.42) {
          windows.push({
            size: [0.045, 0.07, 0.01],
            color: 0xffffff,
            at: [x + 0.08 + column * 0.1, -0.86 + row * 0.2, 0.125],
          })
        }
      }
    }
    x += width + 0.02
  }
  return { towers, windows }
}

const cloudPuffs: [x: number, y: number, width: number, height: number][] = [
  [-0.72, 0.6, 0.62, 0.1],
  [-0.66, 0.69, 0.34, 0.1],
  [0.36, 0.4, 0.5, 0.08],
  [0.44, 0.47, 0.24, 0.08],
  [0.86, 0.8, 0.44, 0.07],
]

const starSpots: [x: number, y: number][] = [
  [-1.18, 0.82],
  [-0.92, 0.46],
  [-0.64, 0.78],
  [-0.38, 0.3],
  [-0.2, 0.66],
  [0.2, 0.86],
  [0.28, 0.42],
  [0.5, 0.7],
  [1.02, 0.3],
  [1.2, 0.84],
]

const clouds = cloudPuffs.map(([x, y, width, height]): Block => ({
  size: [width, height, 0.002],
  color: 0xffffff,
  at: [x, y, 0.108],
}))

const stars = starSpots.map(([x, y], index): Block => ({
  size: [index % 3 ? 0.025 : 0.04, index % 3 ? 0.025 : 0.04, 0.002],
  color: 0xffffff,
  at: [x, y, 0.102],
}))

const createDisc = (radius: number, color: number) => {
  const disc = new Mesh(new CircleGeometry(radius, 14), new MeshBasicMaterial({ color }))
  disc.position.z = 0.104
  return disc
}

export const createWindow = (random: Random) => {
  const root = new Group()
  root.position.set(-1.1, 2.75, WALL_Z)
  const materials = {
    sky: new MeshBasicMaterial(),
    towers: new MeshBasicMaterial(),
    windows: new MeshBasicMaterial(),
    clouds: new MeshBasicMaterial({ transparent: true }),
    stars: new MeshBasicMaterial({ color: 0xfff6dc, transparent: true }),
  }
  const skyline = createSkyline(random)
  const sun = createDisc(0.3, 0xfff0c0)
  const moon = createDisc(0.19, 0xf1ecd6)
  const cloudMesh = createBlockMesh(clouds, materials.clouds)
  const sky: Block = {
    size: [pane.width, pane.height, 0.04],
    color: 0xffffff,
    at: [0, 0, 0.08],
  }
  root.add(
    createBlocks(frame()),
    createBlockMesh([sky], materials.sky),
    createBlockMesh(stars, materials.stars),
    sun,
    moon,
    cloudMesh,
    createBlockMesh(skyline.towers, materials.towers),
    createBlockMesh(skyline.windows, materials.windows),
  )
  return { root, materials, sun, moon, clouds: cloudMesh }
}
