import { Color, PerspectiveCamera, Scene } from 'three'
import { approach, clamp, createRandom, mix, palette, smooth } from '../core'
import {
  createAmp,
  createChair,
  createCharacter,
  createCrowd,
  createDesk,
  createGuitarStand,
  createLights,
  createMonitors,
  createRoom,
} from '../models'
import { createTallShots, createWideShots } from '../timeline'
import type { Keyframe } from '../timeline'
import { createCharacterAnimator } from './animateCharacter'
import { createSetAnimator } from './animateSet'
import { createCloseUp, createLenses, createScreenLayout, isTall } from './framing'
import { mixScenes } from './mixScenes'
import { createPixelPipeline } from './pixelPipeline'
import { sampleScene } from './sceneState'
import { createScreenProjector } from './screenProjector'
import type { Frame, Lens, SceneState, Viewport, World, WorldOptions } from './types'

const SEED = 11
const MIN_FRAME_TIME = 10.5
const MAX_DELTA = 0.05
const SMALL_VIEWPORT = 800

export const createWorld = ({ elements, reducedMotion }: WorldOptions): World => {
  const { stage, safeArea, canvas, perspective, panels } = elements
  const scene = new Scene()
  scene.background = new Color(palette.night)
  const camera = new PerspectiveCamera(42, 1, 0.1, 60)
  const pipeline = createPixelPipeline(canvas, camera)

  const random = createRandom(SEED)
  const room = createRoom(random)
  const crowd = createCrowd(random)
  const monitors = createMonitors()
  const character = createCharacter()
  const chair = createChair()
  const guitarStand = createGuitarStand()
  const lights = createLights(window.innerWidth < SMALL_VIEWPORT ? 512 : 1024)
  scene.add(
    room.root,
    createDesk(),
    createAmp(),
    monitors.root,
    chair,
    guitarStand.root,
    character.root,
    crowd.root,
    lights.root,
  )

  const projector = createScreenProjector(
    perspective,
    elements.camera,
    elements.screens,
    monitors.anchors,
  )
  const animateCharacter = createCharacterAnimator(character)
  const animateSet = createSetAnimator({ room, lights, crowd })
  const pointer = { x: 0, y: 0 }
  const live = reducedMotion ? 0 : 1
  let shots: Keyframe[] = []
  let lenses: Lens[] = []
  let lens: Lens | undefined
  let viewport: Viewport | undefined
  let previous = 0
  let elapsed = 0
  let hopStart = -Infinity
  let current: SceneState | undefined
  let origin: SceneState | undefined
  let lastArrival = 1

  const arrange = () => {
    const width = stage.clientWidth
    const height = stage.clientHeight
    const next: Viewport = {
      width,
      height,
      safeHeight: safeArea.clientHeight,
      tall: isTall(),
    }
    if (next.width !== viewport?.width || next.height !== viewport.height) {
      const size = pipeline.resize(width, height)
      const layout = createScreenLayout(next)
      camera.aspect = size.width / size.height
      monitors.arrange(layout)
      projector.arrange(size.width, size.height, layout)
      shots = next.tall
        ? createTallShots(layout, createCloseUp(next, layout))
        : createWideShots(layout)
    }
    viewport = next
    previous = 0
    lenses = createLenses(next, panels)
  }

  const moveCamera = ({ state, time, delta }: Frame) => {
    const [x, y, z, aimX, aimY, aimZ, fov] = state.shot
    const sway = live * state.sway
    const drift = smooth(0.2, 1, state.sway)
    camera.position.set(
      x + (pointer.x * 0.14 + Math.sin(time * 0.5) * 0.025 * drift) * sway,
      y + (pointer.y * 0.07 + Math.sin(time * 0.7) * 0.015 * drift) * sway,
      z,
    )
    camera.lookAt(aimX, aimY, aimZ)
    camera.fov = viewport?.tall ? fov : fov * clamp(1.6 / camera.aspect, 0.86, 1.35) ** 0.8

    const wanted = state.lens
    const speed = approach(9, delta)
    lens = lens
      ? { zoom: mix(lens.zoom, wanted.zoom, speed), shift: mix(lens.shift, wanted.shift, speed) }
      : wanted
    camera.zoom = lens.zoom
    camera.updateProjectionMatrix()
    camera.projectionMatrix.elements[9] = lens.shift * 2
    camera.updateMatrixWorld()
    return lens.shift
  }

  const resolveState = (position: number, arrival: number) => {
    if (arrival < lastArrival) origin = current
    if (arrival === 1) origin = undefined
    lastArrival = arrival
    const destination = sampleScene(position, shots, lenses)
    current = origin ? mixScenes(origin, destination, arrival) : destination
    return current
  }

  const render = (position: number, now: number, arrival: number) => {
    if (now - previous < MIN_FRAME_TIME) return
    const delta = previous ? Math.min(MAX_DELTA, (now - previous) / 1000) : 0
    previous = now
    elapsed += delta
    const state = resolveState(position, arrival)
    const { chair: seat, pointOfView, guitarInHands, screens } = state
    const frame: Frame = {
      state,
      time: elapsed,
      delta,
      live,
      pointer,
      hop: elapsed - hopStart,
    }
    animateCharacter(frame)
    animateSet(frame)

    chair.position.set(seat.x, 0, seat.z)
    chair.rotation.y = seat.yaw
    chair.visible = !pointOfView
    guitarStand.resting.visible = !guitarInHands

    const shift = moveCamera(frame)
    projector.update(camera, screens, shift)
    pipeline.render(scene, live * elapsed, !pointOfView)
  }

  const followPointer = (event: PointerEvent) => {
    if (event.pointerType !== 'mouse') return
    pointer.x = (event.clientX / window.innerWidth) * 2 - 1
    pointer.y = 1 - (event.clientY / window.innerHeight) * 2
  }
  const hop = () => {
    hopStart = elapsed
  }

  const observer = new ResizeObserver(arrange)
  observer.observe(stage)
  for (const panel of panels) if (panel) observer.observe(panel)
  window.addEventListener('resize', arrange)
  window.addEventListener('pointermove', followPointer, { passive: true })
  canvas.addEventListener('click', hop)
  arrange()

  const dispose = () => {
    observer.disconnect()
    window.removeEventListener('resize', arrange)
    window.removeEventListener('pointermove', followPointer)
    canvas.removeEventListener('click', hop)
    pipeline.dispose()
  }

  return { ready: pipeline.compile(scene), render, dispose }
}
