import { Matrix4 } from 'three'
import type { Object3D, PerspectiveCamera } from 'three'
import type { ScreenLayout } from '../models'

const FLIPPED_IN_CAMERA = new Set([1, 5, 9, 13])
const FLIPPED_IN_OBJECT = new Set([4, 5, 6, 7])
const LIFT = 0.01

const toCssMatrix = (matrix: Matrix4, flipped: Set<number>) =>
  `matrix3d(${matrix.elements
    .map((value, index) => {
      const signed = flipped.has(index) ? -value : value
      return Math.abs(signed) < 1e-10 ? 0 : signed
    })
    .join(',')})`

export const createScreenProjector = (
  perspective: HTMLElement,
  cameraElement: HTMLElement,
  screens: HTMLElement[],
  anchors: Object3D[],
) => {
  const size = { width: 0, height: 0 }
  let shown = false

  const arrange = (width: number, height: number, layout: ScreenLayout) => {
    Object.assign(size, { width, height })
    for (const element of [perspective, cameraElement]) {
      element.style.width = `${width}px`
      element.style.height = `${height}px`
    }
    screens.forEach((screen, index) => {
      const anchor = anchors[index]
      const scale = layout.width / layout.pixelWidth
      anchor.updateMatrixWorld(true)
      const matrix = anchor.matrixWorld
        .clone()
        .multiply(new Matrix4().makeTranslation(0, 0, LIFT))
        .multiply(new Matrix4().makeScale(scale, scale, scale))
      screen.style.width = `${layout.pixelWidth}px`
      screen.style.height = `${layout.pixelHeight}px`
      screen.style.transform = `translate(-50%,-50%) ${toCssMatrix(matrix, FLIPPED_IN_OBJECT)}`
    })
  }

  const update = (camera: PerspectiveCamera, presence: number, shift: number) => {
    const visible = presence > 0.01
    if (visible !== shown) {
      perspective.style.visibility = visible ? 'visible' : 'hidden'
      shown = visible
    }
    if (!visible) return
    const focal = (camera.projectionMatrix.elements[5] * size.height) / 2
    perspective.style.opacity = String(presence)
    perspective.style.transform = `translateY(${shift * size.height}px)`
    perspective.style.perspective = `${focal}px`
    cameraElement.style.transform = `translateZ(${focal}px) ${toCssMatrix(camera.matrixWorldInverse, FLIPPED_IN_CAMERA)} translate(${size.width / 2}px,${size.height / 2}px)`
    perspective.dataset.interactive = String(presence > 0.9)
  }

  return { arrange, update }
}
