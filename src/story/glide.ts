import type { Glide } from './types'

const LEG_DURATIONS = [2200, 1800, 1300, 2400, 2000]
const SHORTEST = 600
const KICK = 1.6
const FASTEST_START = 2.8

const measureDuration = (from: number, to: number) => {
  const start = Math.min(from, to)
  const end = Math.max(from, to)
  const total = LEG_DURATIONS.reduce((sum, duration, leg) => {
    const share = Math.max(0, Math.min(end, leg + 1) - Math.max(start, leg))
    return sum + share * duration
  }, 0)
  return Math.max(SHORTEST, total)
}

export const createGlide = (from: number, to: number, velocity: number, now: number): Glide => {
  const duration = measureDuration(from, to)
  const average = (to - from) / duration
  const pace = average ? velocity / average : 0
  const startPace = pace < 0 ? 0 : Math.min(FASTEST_START, Math.max(KICK, pace))
  return { from, to, velocity: startPace * average, start: now, duration }
}

export const sampleGlide = ({ from, to, velocity, start, duration }: Glide, now: number) => {
  const time = Math.min(1, Math.max(0, (now - start) / duration))
  const distance = to - from
  const push = velocity * duration
  const bend = 3 * distance - 2 * push
  const settle = push - 2 * distance
  return {
    position: time === 1 ? to : from + time * (push + time * (bend + time * settle)),
    velocity: (push + time * (2 * bend + time * 3 * settle)) / duration,
    done: time === 1,
  }
}
