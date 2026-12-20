import type { Random } from './types'

export const createRandom = (initialSeed: number): Random => {
  let seed = initialSeed
  return (min = 0, max = 1) => {
    seed = (seed * 16807) % 2147483647
    return min + (max - min) * (seed / 2147483647)
  }
}
