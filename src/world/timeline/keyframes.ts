import { mix, smooth } from '../core'
import type { Keyframe } from './types'

export const findSegment = <Key extends [time: number, ...rest: unknown[]]>(
  keys: Key[],
  time: number,
) => {
  let index = 0
  while (index < keys.length - 2 && time > keys[index + 1][0]) index++
  const from = keys[index]
  const to = keys[index + 1]
  return { from, to, amount: smooth(from[0], to[0], time) }
}

export const sampleKeyframes = (keys: Keyframe[], time: number) => {
  const { from, to, amount } = findSegment(keys, time)
  return from.slice(1).map((value, index) => mix(value, to[index + 1], amount))
}
