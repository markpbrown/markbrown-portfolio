import { useEffect, useState, useSyncExternalStore } from 'react'
import { createStory } from '@/story'

const reducedMotionQuery = '(prefers-reduced-motion: reduce)'

export const useStory = () => {
  const [reducedMotion] = useState(() => window.matchMedia(reducedMotionQuery).matches)
  const [story] = useState(() => createStory(reducedMotion))
  const snapshot = useSyncExternalStore(story.subscribe, story.getSnapshot)

  useEffect(() => story.start(), [story])

  return { story, reducedMotion, ...snapshot }
}
