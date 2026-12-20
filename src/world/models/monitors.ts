import { Group, Mesh, MeshBasicMaterial, PlaneGeometry } from 'three'
import type { Texture } from 'three'
import { createBlocks, paintTexture, palette } from '../core'
import type { ScreenLayout } from './types'

const BEZEL = 0.1
const STAND_ELEVATION = 1.11

type Stroke = [color: string, x: number, y: number, width: number, height: number]

const lines = (count: number, stroke: (index: number) => Stroke) =>
  Array.from({ length: count }, (_, index) => stroke(index))

const paintFace = (width: number, height: number, strokes: Stroke[]) =>
  paintTexture(width, height, (context) => {
    const base: Stroke[] = [
      ['#111a24', 0, 0, width, height],
      ['#070c12', 0, 0, width, 8],
      ['#1f2c3b', 2, 2, 32, 6],
    ]
    for (const [color, x, y, w, h] of [...base, ...strokes]) {
      context.fillStyle = color
      context.fillRect(x, y, w, h)
    }
  })

const createFaces = () => ({
  landscape: [
    paintFace(120, 75, [
      ['#ffffff', 5, 13, 46, 6],
      ['#7fd0ff', 5, 22, 58, 3],
      ...lines(3, (index) => ['#8593a1', 5, 28 + index * 4, 106 - index * 14, 2]),
      ...lines(4, (index) => ['#ffb347', 5, 43 + index * 6, 20, 2]),
      ...lines(4, (index) => ['#8593a1', 34, 43 + index * 6, 72 - (index % 2) * 10, 2]),
    ]),
    paintFace(120, 75, [
      ['#ffffff', 5, 13, 66, 6],
      ['#7fd0ff', 5, 22, 50, 3],
      ['#4b5560', 5, 30, 50, 29],
      ['#cfdae4', 28, 44, 5, 9],
      ...lines(8, (index) => ['#8593a1', 60, 30 + index * 4, 52 - (index % 3) * 8, 2]),
      ['#8ff0b0', 60, 65, 44, 2],
    ]),
  ],
  portrait: [
    paintFace(60, 116, [
      ['#ffffff', 5, 14, 34, 6],
      ['#7fd0ff', 5, 24, 46, 3],
      ...lines(6, (index) => ['#8593a1', 5, 33 + index * 4, 50 - (index % 3) * 7, 2]),
      ...lines(4, (index) => ['#ffb347', 5, 62 + index * 9, 14, 2]),
      ...lines(8, (index) => [
        '#8593a1',
        23,
        62 + Math.floor(index / 2) * 9 + (index % 2) * 4,
        index % 2 ? 18 : 32,
        2,
      ]),
    ]),
    paintFace(60, 116, [
      ['#ffffff', 5, 14, 44, 6],
      ['#7fd0ff', 5, 24, 38, 3],
      ['#4b5560', 5, 32, 50, 28],
      ['#cfdae4', 27, 46, 5, 9],
      ...lines(9, (index) => ['#8593a1', 5, 66 + index * 4, 50 - (index % 3) * 8, 2]),
      ['#8ff0b0', 5, 106, 36, 2],
    ]),
  ],
})

const createMonitor = (faces: { landscape: Texture; portrait: Texture }) => {
  const root = new Group()
  const frame = createBlocks([{ size: [1, 1, 0.08], color: palette.black, at: [0, 0, -0.05] }])
  const stand = createBlocks([
    { size: [0.16, 0.5, 0.1], color: palette.black, at: [0, 0, -0.14] },
    { size: [0.7, 0.05, 0.34], color: palette.black, at: [0, -0.09, -0.05] },
  ])
  const material = new MeshBasicMaterial({ map: faces.landscape })
  const face = new Mesh(new PlaneGeometry(1, 1), material)
  face.position.z = 0.001
  root.add(frame, stand, face)

  const arrange = (layout: ScreenLayout, side: number) => {
    root.position.set(layout.centers[side], layout.elevation, layout.depth)
    root.rotation.y = side === 0 ? layout.tilt : -layout.tilt
    frame.scale.set(layout.width + BEZEL, layout.height + BEZEL, 1)
    face.scale.set(layout.width, layout.height, 1)
    stand.position.y = STAND_ELEVATION - layout.elevation
    material.map = layout.portrait ? faces.portrait : faces.landscape
  }
  return { root, arrange }
}

export const createMonitors = () => {
  const root = new Group()
  const faces = createFaces()
  const monitors = [0, 1].map((side) =>
    createMonitor({ landscape: faces.landscape[side], portrait: faces.portrait[side] }),
  )
  root.add(...monitors.map((monitor) => monitor.root))
  return {
    root,
    anchors: monitors.map((monitor) => monitor.root),
    arrange: (layout: ScreenLayout) =>
      monitors.forEach((monitor, side) => monitor.arrange(layout, side)),
  }
}
