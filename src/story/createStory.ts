import { LAST_CHAPTER, chapters } from './chapters'
import { createGlide, sampleGlide } from './glide'
import { listenForGestures } from './listenForGestures'
import type { Direction, FrameListener, Glide, Story, StorySnapshot } from './types'

const JOURNEY_BASE = 1200
const JOURNEY_PER_CHAPTER = 280
const PANEL_OPENS = 0.84
const PANEL_REACH = 0.1
const DRAG_REST = 160
const DRAG_SPEED = 18
const SCROLL_TOLERANCE = 2

const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value))

const scrollRange = () => Math.max(1, document.documentElement.scrollHeight - window.innerHeight)

const readScroll = () => clamp(window.scrollY / scrollRange(), 0, 1) * LAST_CHAPTER

const isKnownChapter = (name: string): name is keyof typeof chapters => name in chapters

export const createStory = (reducedMotion: boolean): Story => {
  const frameListeners = new Set<FrameListener>()
  const snapshotListeners = new Set<() => void>()
  let snapshot: StorySnapshot = { chapter: 0, openChapter: null, started: false }
  let stop: (() => void) | undefined
  let glide: Glide | undefined
  let position = 0
  let velocity = 0
  let target = 0
  let journey = { start: -Infinity, duration: 1 }
  let arrival = 1
  let writtenScroll = 0
  let dragged = -Infinity

  const publish = () => {
    const landed = arrival > PANEL_OPENS && Math.abs(position - target) < PANEL_REACH
    const next = {
      chapter: target,
      openChapter: landed ? target : null,
      started: target > 0 || position > PANEL_REACH,
    }
    const { chapter, openChapter, started } = snapshot
    if (next.chapter === chapter && next.openChapter === openChapter && next.started === started)
      return
    snapshot = next
    snapshotListeners.forEach((listener) => listener())
  }

  const writeScroll = () => {
    window.scrollTo(0, (position / LAST_CHAPTER) * scrollRange())
    writtenScroll = window.scrollY
  }

  const jumpTo = (chapter: number) => {
    target = chapter
    position = chapter
    velocity = 0
    glide = undefined
    dragged = -Infinity
    writeScroll()
  }

  const glideTo = (chapter: number) => {
    target = chapter
    dragged = -Infinity
    if (reducedMotion) jumpTo(chapter)
    else glide = createGlide(position, chapter, velocity, performance.now())
    publish()
  }

  const step = (direction: Direction) => {
    const heading = Math.sign(target - position)
    const turning = heading !== 0 && heading !== direction
    const nearest = direction > 0 ? Math.floor(position) : Math.ceil(position)
    const chapter = clamp((turning ? nearest : target) + direction, 0, LAST_CHAPTER)
    if (chapter !== target) glideTo(chapter)
  }

  const goTo = (chapter: number) => {
    const steps = chapter - position
    const distance = Math.abs(steps)
    const nextDoor = steps > 0 ? distance <= 1 : distance < 0.5
    if (reducedMotion || nextDoor) {
      glideTo(chapter)
      return
    }
    journey = {
      start: performance.now(),
      duration: JOURNEY_BASE + distance * JOURNEY_PER_CHAPTER,
    }
    arrival = 0
    jumpTo(chapter)
    publish()
  }

  const followScrollbar = (now: number, delta: number) => {
    if (Math.abs(window.scrollY - writtenScroll) > SCROLL_TOLERANCE) {
      writtenScroll = window.scrollY
      dragged = now
      glide = undefined
    }
    if (dragged === -Infinity) return false
    const goal = readScroll()
    position += (goal - position) * (reducedMotion ? 1 : 1 - Math.exp(-delta * DRAG_SPEED))
    velocity = 0
    target = Math.round(goal)
    if (now - dragged > DRAG_REST) glideTo(target)
    return true
  }

  const advance = (now: number, delta: number) => {
    if (followScrollbar(now, delta) || !glide) return
    const moved = sampleGlide(glide, now)
    position = moved.position
    velocity = moved.done ? 0 : moved.velocity
    if (moved.done) glide = undefined
    writeScroll()
  }

  const start = () => {
    let request = 0
    let previous = 0
    const requested = window.location.hash.slice(1)
    jumpTo(isKnownChapter(requested) ? chapters[requested] : Math.round(readScroll()))

    const frame = (now: number) => {
      const delta = previous ? Math.min(0.05, (now - previous) / 1000) : 0
      previous = now
      advance(now, delta)
      arrival = clamp((now - journey.start) / journey.duration, 0, 1)
      publish()
      frameListeners.forEach((listener) => listener(position, now, arrival))
      request = requestAnimationFrame(frame)
    }

    const stopGestures = listenForGestures({
      onStep: step,
      onEdge: (direction) => goTo(direction > 0 ? LAST_CHAPTER : 0),
    })
    const onResize = () => {
      if (dragged === -Infinity) writeScroll()
    }
    window.addEventListener('resize', onResize)
    request = requestAnimationFrame(frame)

    stop = () => {
      cancelAnimationFrame(request)
      stopGestures()
      window.removeEventListener('resize', onResize)
      stop = undefined
    }
    return () => stop?.()
  }

  return {
    start,
    release: () => stop?.(),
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
