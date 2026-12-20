import { useEffect, useRef, useState } from 'react'
import type { Story } from '@/story'
import type { World } from '@/world'
import type { WorldStatus } from './types'

const SIGN_FONT = '72px "Jersey 10"'

interface UseWorldOptions {
  story: Story
  reducedMotion: boolean
}

const query = (root: HTMLElement, part: string) =>
  root.querySelector<HTMLElement>(`[data-world="${part}"]`)!

export const useWorld = ({ story, reducedMotion }: UseWorldOptions) => {
  const root = useRef<HTMLDivElement>(null)
  const [status, setStatus] = useState<WorldStatus>('loading')

  useEffect(() => {
    let cancelled = false
    let world: World | undefined
    let stopFrames: (() => void) | undefined

    const load = async () => {
      const [{ createWorld }] = await Promise.all([
        import('@/world'),
        document.fonts.load(SIGN_FONT),
      ])
      if (cancelled || !root.current) return
      const element = root.current
      world = createWorld({
        reducedMotion,
        elements: {
          stage: query(element, 'stage'),
          safeArea: query(element, 'safe-area'),
          canvas: query(element, 'canvas') as HTMLCanvasElement,
          perspective: query(element, 'perspective'),
          camera: query(element, 'camera'),
          screens: [...element.querySelectorAll<HTMLElement>('[data-world="screen"]')],
          panels: ['hello', 'about', null, null, 'guitar', 'contact'].map((id) =>
            id ? element.querySelector<HTMLElement>(`#${id}`) : null,
          ),
        },
      })
      await world.ready
      if (cancelled) return
      stopFrames = story.onFrame(world.render)
      setStatus('ready')
    }

    load().catch(() => {
      if (cancelled) return
      story.release()
      setStatus('unsupported')
    })

    return () => {
      cancelled = true
      stopFrames?.()
      world?.dispose()
    }
  }, [story, reducedMotion])

  return { root, status }
}
