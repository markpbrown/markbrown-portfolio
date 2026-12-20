import { clamp, findRange, mix, smooth } from '../core'
import { DESK_X } from '../models'
import type { ScreenLayout } from '../models'
import type { Lens, Viewport } from './types'

const MONITOR_Z = -4.12
const CLOSE_UP_FOV = 46
const HEADER_SPACE = 72
const BOTTOM_SPACE = { roomy: 64, tight: 16 }
const ROOMY_HEIGHT = 740
const SIDE_SPACE = 14
const TALL_SCREEN = { height: 1.8, base: 1.17, gap: 0.12, maxWidth: 560, minHeight: 560 }
const WIDE_SCREEN = { width: 1.96, offset: 1.03, elevation: 1.86, tilt: 0.07 }
const SHORT_VIEWPORT = 500

const REFERENCE_ASPECT = 390 / 844
const referenceZones: Record<number, [start: number, end: number]> = {
  0: [0.393, 1],
  1: [0.076, 0.47],
  4: [0.076, 0.385],
  5: [0.076, 0.579],
}
const neutralLens: Lens = { zoom: 1, shift: 0 }
const monitorChapters = new Set([2, 3])
const WIDE_SCREEN_TOP = { wanted: 68, rendered: 0.083, maxShift: 0.06 }

const createWideLens = (viewport: Viewport, chapter: number): Lens => {
  if (!monitorChapters.has(chapter)) return neutralLens
  const { wanted, rendered, maxShift } = WIDE_SCREEN_TOP
  return { zoom: 1, shift: clamp(wanted / viewport.height - rendered, 0, maxShift) }
}

const closeUpArea = (viewport: Viewport) => ({
  width: viewport.width - SIDE_SPACE * 2,
  height:
    viewport.safeHeight -
    HEADER_SPACE -
    (viewport.safeHeight > ROOMY_HEIGHT ? BOTTOM_SPACE.roomy : BOTTOM_SPACE.tight),
})

export const isTall = () => window.matchMedia('(max-aspect-ratio: 4/5)').matches

export const createScreenLayout = (viewport: Viewport): ScreenLayout => {
  if (!viewport.tall) {
    const compact = viewport.height < SHORT_VIEWPORT
    const pixelWidth = compact ? 640 : 960
    const pixelHeight = compact ? 400 : 600
    return {
      portrait: false,
      width: WIDE_SCREEN.width,
      height: (WIDE_SCREEN.width * pixelHeight) / pixelWidth,
      centers: [DESK_X - WIDE_SCREEN.offset, DESK_X + WIDE_SCREEN.offset],
      elevation: WIDE_SCREEN.elevation,
      depth: MONITOR_Z,
      tilt: WIDE_SCREEN.tilt,
      pixelWidth,
      pixelHeight,
    }
  }
  const area = closeUpArea(viewport)
  const aspect = area.width / area.height
  const pixelHeight = Math.max(
    TALL_SCREEN.minHeight,
    Math.min(area.width, TALL_SCREEN.maxWidth) / aspect,
  )
  const width = TALL_SCREEN.height * aspect
  const offset = width / 2 + TALL_SCREEN.gap
  return {
    portrait: true,
    width,
    height: TALL_SCREEN.height,
    centers: [DESK_X - offset, DESK_X + offset],
    elevation: TALL_SCREEN.base + TALL_SCREEN.height / 2,
    depth: MONITOR_Z,
    tilt: 0,
    pixelWidth: pixelHeight * aspect,
    pixelHeight,
  }
}

export const createCloseUp = (viewport: Viewport, layout: ScreenLayout) => {
  const area = closeUpArea(viewport)
  const unitsPerPixel = layout.height / area.height
  const center = HEADER_SPACE + area.height / 2
  return {
    y: layout.elevation - (viewport.height / 2 - center) * unitsPerPixel,
    distance: (viewport.height * unitsPerPixel) / (2 * Math.tan((CLOSE_UP_FOV * Math.PI) / 360)),
    fov: CLOSE_UP_FOV,
  }
}

export const createLenses = (viewport: Viewport, panels: (HTMLElement | null)[]): Lens[] =>
  panels.map((panel, chapter) => {
    const reference = referenceZones[chapter]
    if (!viewport.tall) return createWideLens(viewport, chapter)
    if (!panel || !reference) return neutralLens
    const top = panel.offsetTop / viewport.height
    const zone: [start: number, end: number] =
      chapter === 0
        ? [top + panel.offsetHeight / viewport.height, 1]
        : [HEADER_SPACE / viewport.height, top]
    const fit = (zone[1] - zone[0]) / (reference[1] - reference[0])
    const zoom = clamp(
      Math.min(fit, viewport.width / viewport.height / REFERENCE_ASPECT),
      0.5,
      1.35,
    )
    const referenceCenter = (reference[0] + reference[1]) / 2 - 0.5
    const center = (zone[0] + zone[1]) / 2 - 0.5
    return { zoom, shift: center - referenceCenter * zoom }
  })

export const sampleLens = (lenses: Lens[], position: number): Lens => {
  const { index, amount } = findRange(position, lenses.length)
  const eased = smooth(0.3, 0.8, amount)
  return {
    zoom: mix(lenses[index].zoom, lenses[index + 1].zoom, eased),
    shift: mix(lenses[index].shift, lenses[index + 1].shift, eased),
  }
}
