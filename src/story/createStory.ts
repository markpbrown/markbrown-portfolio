import Lenis from 'lenis'
import { LAST_CHAPTER, chapters } from './chapters'
import type { FrameListener, Story, StorySnapshot } from './types'

const IDLE_BEFORE_PLAY = 170
const SETTLED_SPEED = 2
const SNAP_BACK = 0.035
const ARRIVED = 0.004
const FOLLOW_SPEED = 11
const JOURNEY_BASE = 1500
const JOURNEY_PER_CHAPTER = 300
const PANEL_OPENS = 0.84
const FORWARD_KEYS = new Set(['ArrowDown', 'PageDown', ' ', 'End'])
const BACKWARD_KEYS = new Set(['ArrowUp', 'PageUp', 'Home'])

const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value))

const easeInOut = (amount: number) =>
  amount < 0.5 ? 2 * amount * amount : 1 - (-2 * amount + 2) ** 2 / 2

const scrollRange = () => document.documentElement.scrollHeight - window.innerHeight

const isKnownChapter = (name: string): name is keyof typeof chapters => name in chapters

export const createStory = (reducedMotion: boolean): Story => {
  const frameListeners = new Set<FrameListener>()
  const snapshotListeners = new Set<() => void>()
  let snapshot: StorySnapshot = { chapter: 0, openChapter: null, started: false }
  let lenis: Lenis | undefined
  let position = 0
  let direction = 1
  let playing = false
  let lastInput = -Infinity
  let journey = { start: -Infinity, duration: 1 }
  let arrival = 1

  const publish = () => {
    const chapter = Math.round(position)
    const reach = chapter === 0 ? 0.09 : 0.14
    const landed = arrival > PANEL_OPENS && Math.abs(position - chapter) < reach
    const openChapter = landed ? chapter : null
    const started = position > 0.04
    const { chapter: oldChapter, openChapter: oldOpen, started: oldStarted } = snapshot
    if (chapter === oldChapter && openChapter === oldOpen && started === oldStarted) return
    snapshot = { chapter, openChapter, started }
    snapshotListeners.forEach((listener) => listener())
  }

  const playTo = (chapter: number, duration: number) => {
    const top = (chapter / LAST_CHAPTER) * scrollRange()
    if (!lenis) {
      window.scrollTo(0, top)
      return
    }
    playing = true
    lenis.scrollTo(top, {
      duration,
      easing: easeInOut,
      onComplete: () => {
        playing = false
      },
    })
  }

  const travelTo = (chapter: number, distance: number) => {
    journey = {
      start: performance.now(),
      duration: JOURNEY_BASE + distance * JOURNEY_PER_CHAPTER,
    }
    arrival = 0
    playing = false
    position = chapter
    lenis?.scrollTo((chapter / LAST_CHAPTER) * scrollRange(), { immediate: true })
  }

  const goTo = (chapter: number) => {
    const steps = chapter - position
    const distance = Math.abs(steps)
    if (distance < ARRIVED) return
    const nextDoor = steps > 0 ? distance <= 1 : distance < 0.5
    if (!lenis || nextDoor) playTo(chapter, clamp(distance * 1.5, 1.2, 4.5))
    else travelTo(chapter, distance)
  }

  const continuePlaying = (goal: number, now: number) => {
    if (!lenis || playing || now - lastInput < IDLE_BEFORE_PLAY) return
    if (Math.abs(lenis.velocity) >= SETTLED_SPEED) return
    const nearest = Math.round(goal)
    const offset = Math.abs(goal - nearest)
    if (offset < ARRIVED) return
    const next = direction > 0 ? Math.ceil(goal) : Math.floor(goal)
    const destination = offset < SNAP_BACK ? nearest : next
    playTo(destination, 0.5 + Math.abs(destination - goal) * 3)
  }

  const takeOver = () => {
    lastInput = performance.now()
    playing = false
  }
  const onWheel = (event: WheelEvent) => {
    if (event.deltaY) direction = Math.sign(event.deltaY)
    takeOver()
  }
  const onKeyDown = (event: KeyboardEvent) => {
    if (FORWARD_KEYS.has(event.key)) direction = 1
    else if (BACKWARD_KEYS.has(event.key)) direction = -1
    else return
    takeOver()
  }

  const start = () => {
    if (!reducedMotion) lenis = new Lenis({ lerp: 0.09 })
    let request = 0
    let previous = 0
    let lastScroll = window.scrollY

    const frame = (now: number) => {
      lenis?.raf(now)
      const delta = previous ? Math.min(0.05, (now - previous) / 1000) : 0
      const scroll = window.scrollY
      if (Math.abs(scroll - lastScroll) > 0.5 && !playing)
        direction = Math.sign(scroll - lastScroll)
      lastScroll = scroll
      const goal = clamp(scroll / Math.max(1, scrollRange()), 0, 1) * LAST_CHAPTER
      continuePlaying(goal, now)

      if (reducedMotion) position = Math.round(goal)
      else if (!previous) position = goal
      else position += (goal - position) * (1 - Math.exp(-delta * FOLLOW_SPEED))
      if (Math.abs(position - goal) < 0.0004) position = goal
      previous = now
      arrival = clamp((now - journey.start) / journey.duration, 0, 1)

      publish()
      frameListeners.forEach((listener) => listener(position, now, arrival))
      request = requestAnimationFrame(frame)
    }

    window.addEventListener('wheel', onWheel, { passive: true })
    window.addEventListener('touchmove', takeOver, { passive: true })
    window.addEventListener('keydown', onKeyDown)
    const requested = window.location.hash.slice(1)
    if (isKnownChapter(requested)) {
      window.scrollTo(0, (chapters[requested] / LAST_CHAPTER) * scrollRange())
    }
    request = requestAnimationFrame(frame)

    return () => {
      cancelAnimationFrame(request)
      window.removeEventListener('wheel', onWheel)
      window.removeEventListener('touchmove', takeOver)
      window.removeEventListener('keydown', onKeyDown)
      lenis?.destroy()
      lenis = undefined
    }
  }

  return {
    start,
    goTo,
    onFrame: (listener) => {
      frameListeners.add(listener)
      return () => frameListeners.delete(listener)
    },
    subscribe: (listener) => {
      snapshotListeners.add(listener)
      return () => snapshotListeners.delete(listener)
    },
    getSnapshot: () => snapshot,
  }
}
