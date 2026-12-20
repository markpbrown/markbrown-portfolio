import { DESK_X, STAGE_X, STAGE_Z } from '../models'
import type { ScreenLayout } from '../models'
import type { Keyframe, Shot } from './types'

const hold = (start: number, end: number, shot: Shot): Keyframe[] => [
  [start, ...shot],
  [end, ...shot],
]

export const createWideShots = ({
  centers: [left, right],
  elevation,
  depth,
}: ScreenLayout): Keyframe[] => [
  ...hold(0, 0.12, [0.35, 1.7, 5.5, -0.2, 1.5, 0, 42]),
  [0.5, 2.6, 2.2, 3.4, 2.6, 1.4, -2, 44],
  [0.92, 5.9, 2, -1.75, 3.15, 1.42, -2.62, 50],
  [1.12, 5.85, 2, -1.7, 3.15, 1.42, -2.62, 50],
  [1.45, 3.9, 2.6, -0.75, 3.3, 1.75, -4, 52],
  [1.75, DESK_X, 2, -1.62, DESK_X, 1.78, depth, 62],
  [1.96, left + 0.12, 1.9, -2.36, left + 0.02, elevation - 0.03, depth, 52],
  [2.2, left + 0.14, 1.9, -2.36, left + 0.04, elevation - 0.03, depth, 52],
  [2.5, DESK_X, 1.95, -1.9, DESK_X, 1.8, depth, 58],
  [2.8, right - 0.12, 1.9, -2.36, right - 0.02, elevation - 0.03, depth, 52],
  [3.14, right - 0.14, 1.9, -2.36, right - 0.04, elevation - 0.03, depth, 52],
  [3.4, DESK_X - 0.2, 2.35, -0.5, DESK_X, 1.6, -4, 56],
  [3.7, 0.6, 2.1, 3.6, -0.4, 1.5, -2, 48],
  [3.96, -1.45, 1.45, 3.9, -1.35, 1.62, STAGE_Z, 42],
  [4.2, -1.45, 1.45, 3.8, -1.35, 1.62, STAGE_Z, 42],
  [4.8, -2.02, 2.02, 1.5, -2, 1.9, STAGE_Z, 40],
  [5, -2.02, 2.02, 1.42, -2, 1.9, STAGE_Z, 40],
]

export const createTallShots = (
  layout: ScreenLayout,
  closeUp: { y: number; distance: number; fov: number },
): Keyframe[] => {
  const focus = (x: number): Shot => [
    x,
    closeUp.y,
    layout.depth + closeUp.distance,
    x,
    closeUp.y,
    layout.depth,
    closeUp.fov,
  ]
  return [
    ...hold(0, 0.12, [1.25, 1.7, 6.4, 1.25, 2.3, 0.8, 44]),
    [0.5, 2.6, 2.3, 4.2, 2.8, 1.2, -2, 48],
    [0.9, 5.8, 2.2, -0.7, 3.3, 0.72, -2.9, 54],
    [1.12, 5.75, 2.2, -0.65, 3.3, 0.72, -2.9, 54],
    [1.5, 3.7, 2.7, 0.5, DESK_X, 1.5, -4, 54],
    ...hold(1.94, 2.24, focus(layout.centers[0])),
    ...hold(2.8, 3.14, focus(layout.centers[1])),
    [3.4, DESK_X - 0.3, 2.4, 1, DESK_X - 0.3, 1.4, -4, 56],
    [3.7, 0, 2.2, 4.6, -0.6, 1.2, -2, 52],
    ...hold(3.96, 4.2, [STAGE_X + 0.3, 1.5, 4.6, STAGE_X + 0.3, -0.2, STAGE_Z, 62]),
    [4.8, STAGE_X + 0.36, 2, 2.6, STAGE_X + 0.36, 1.25, STAGE_Z, 47],
    [5, STAGE_X + 0.36, 2, 2.55, STAGE_X + 0.36, 1.25, STAGE_Z, 47],
  ]
}
