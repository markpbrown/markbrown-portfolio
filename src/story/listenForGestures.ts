import type { Direction, GestureHandlers } from './types'

const QUIET_GAP = 160
const NEXT_GESTURE = 550
const HELD_SCROLL = 1300
const STILL_PUSHING = 0.8
const LINE_HEIGHT = 33
const WHEEL_TRAVEL = { onward: 6, turning: 20 }
const SWIPE_TRAVEL = 22
const ZOOMED_IN = 1.01

const stepKeys: Record<string, Direction> = {
  ArrowDown: 1,
  PageDown: 1,
  ArrowUp: -1,
  PageUp: -1,
}
const edgeKeys: Record<string, Direction> = { End: 1, Home: -1 }

const isZoomedIn = () => (window.visualViewport?.scale ?? 1) > ZOOMED_IN

export const listenForGestures = ({ onStep, onEdge }: GestureHandlers) => {
  const wheel = { time: -Infinity, direction: 0, travel: 0, peak: 0, stepped: false }
  const last = { time: -Infinity, direction: 0 }
  let touch: { x: number; y: number } | undefined

  const step = (direction: Direction) => {
    last.time = performance.now()
    last.direction = direction
    onStep(direction)
  }

  const onWheel = (event: WheelEvent) => {
    if (event.ctrlKey || isZoomedIn()) return
    event.preventDefault()
    if (!event.deltaY || Math.abs(event.deltaX) > Math.abs(event.deltaY)) return
    const now = performance.now()
    const size = Math.abs(event.deltaY) * (event.deltaMode ? LINE_HEIGHT : 1)
    const direction = event.deltaY > 0 ? 1 : -1
    if (now - wheel.time > QUIET_GAP || direction !== wheel.direction) {
      Object.assign(wheel, { direction, travel: 0, peak: 0, stepped: false })
    }
    wheel.time = now
    wheel.travel += size
    wheel.peak = Math.max(wheel.peak, size)

    const onward = direction === last.direction
    if (wheel.travel < (onward ? WHEEL_TRAVEL.onward : WHEEL_TRAVEL.turning)) return
    const elapsed = now - last.time
    const held = elapsed > HELD_SCROLL && size >= wheel.peak * STILL_PUSHING
    const allowed = !onward || (wheel.stepped ? held : elapsed > NEXT_GESTURE)
    if (!allowed) return
    wheel.stepped = true
    step(direction)
  }

  const onKeyDown = (event: KeyboardEvent) => {
    if (event.altKey || event.ctrlKey || event.metaKey) return
    const space = event.key === ' ' && !(event.target as Element).closest('button')
    const direction = space ? (event.shiftKey ? -1 : 1) : stepKeys[event.key]
    const edge = edgeKeys[event.key]
    if (!direction && !edge) return
    event.preventDefault()
    if (edge) onEdge(edge)
    else if (!event.repeat || performance.now() - last.time > HELD_SCROLL) step(direction)
  }

  const onTouchStart = ({ touches }: TouchEvent) => {
    touch = touches.length === 1 ? { x: touches[0].clientX, y: touches[0].clientY } : undefined
  }

  const onTouchMove = (event: TouchEvent) => {
    if (event.touches.length > 1 || isZoomedIn()) return
    if (event.cancelable) event.preventDefault()
    if (!touch) return
    const distance = touch.y - event.touches[0].clientY
    const sideways = Math.abs(touch.x - event.touches[0].clientX)
    if (Math.abs(distance) < SWIPE_TRAVEL || sideways > Math.abs(distance)) return
    touch = undefined
    step(distance > 0 ? 1 : -1)
  }

  window.addEventListener('wheel', onWheel, { passive: false })
  window.addEventListener('keydown', onKeyDown)
  window.addEventListener('touchstart', onTouchStart, { passive: true })
  window.addEventListener('touchmove', onTouchMove, { passive: false })
  return () => {
    window.removeEventListener('wheel', onWheel)
    window.removeEventListener('keydown', onKeyDown)
    window.removeEventListener('touchstart', onTouchStart)
    window.removeEventListener('touchmove', onTouchMove)
  }
}
