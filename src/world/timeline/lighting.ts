import { Color } from 'three'
import { mix, smooth } from '../core'
import type { Mood } from './types'

const day: Mood = {
  levels: {
    ambient: 4,
    key: 46,
    screen: 4,
    sign: 5,
    clouds: 1,
    stars: 0,
    sunX: 0.72,
    sunY: 0.56,
    moonY: -0.82,
  },
  colors: {
    ambient: 0xe4edff,
    key: 0xfff0dc,
    sky: 0x74c0f0,
    towers: 0x557fa6,
    windows: 0xa8d0e6,
    clouds: 0xffffff,
    sun: 0xfff3b8,
  },
}

const goldenHour: Mood = {
  levels: {
    ambient: 1.7,
    key: 62,
    screen: 14,
    sign: 7,
    clouds: 1,
    stars: 0,
    sunX: -0.3,
    sunY: 0.36,
    moonY: -0.82,
  },
  colors: {
    ambient: 0xffdcb4,
    key: 0xffc98a,
    sky: 0xffdf9c,
    towers: 0x8f6a5c,
    windows: 0xffe3a8,
    clouds: 0xfff0d6,
    sun: 0xfff0b0,
  },
}

const sunset: Mood = {
  levels: {
    ambient: 0.95,
    key: 38,
    screen: 9,
    sign: 8,
    clouds: 0.9,
    stars: 0,
    sunX: -0.62,
    sunY: -0.1,
    moonY: -0.82,
  },
  colors: {
    ambient: 0xe0a0a8,
    key: 0xffb070,
    sky: 0xe96a42,
    towers: 0x57304e,
    windows: 0xffcf7a,
    clouds: 0xffa683,
    sun: 0xffd27a,
  },
}

const dusk: Mood = {
  levels: {
    ambient: 0.75,
    key: 30,
    screen: 9,
    sign: 9,
    clouds: 0.45,
    stars: 0.35,
    sunX: -0.8,
    sunY: -0.82,
    moonY: -0.4,
  },
  colors: {
    ambient: 0xa08fe0,
    key: 0xffc98a,
    sky: 0x45336f,
    towers: 0x1d1838,
    windows: 0xffcf7a,
    clouds: 0x7a5590,
    sun: 0xffa060,
  },
}

const night: Mood = {
  levels: {
    ambient: 0.42,
    key: 70,
    screen: 2,
    sign: 2,
    clouds: 0,
    stars: 1,
    sunX: -0.42,
    sunY: -0.82,
    moonY: 0.6,
  },
  colors: {
    ambient: 0x7a80c8,
    key: 0xffe9d0,
    sky: 0x0b1128,
    towers: 0x060a18,
    windows: 0xffcf7a,
    clouds: 0x2a3358,
    sun: 0xffa060,
  },
}

const morning: Mood = {
  levels: {
    ambient: 2.7,
    key: 44,
    screen: 3,
    sign: 4,
    clouds: 1,
    stars: 0,
    sunX: -0.42,
    sunY: 0.36,
    moonY: -0.82,
  },
  colors: {
    ambient: 0xffe9dc,
    key: 0xffe2c8,
    sky: 0xffb993,
    towers: 0x99708a,
    windows: 0xffe0b0,
    clouds: 0xffe9dd,
    sun: 0xfff3c4,
  },
}

const moods = [day, goldenHour, sunset, dusk, night, morning].map(({ levels, colors }) => ({
  levels,
  colors: {
    ambient: new Color(colors.ambient),
    key: new Color(colors.key),
    sky: new Color(colors.sky),
    towers: new Color(colors.towers),
    windows: new Color(colors.windows),
    clouds: new Color(colors.clouds),
    sun: new Color(colors.sun),
  },
}))

const levelNames = Object.keys(day.levels) as (keyof Mood['levels'])[]
const colorNames = Object.keys(day.colors) as (keyof Mood['colors'])[]
const current = {
  levels: { ...moods[0].levels },
  colors: {
    ambient: new Color(),
    key: new Color(),
    sky: new Color(),
    towers: new Color(),
    windows: new Color(),
    clouds: new Color(),
    sun: new Color(),
  },
}

export const sampleMood = (time: number) => {
  const index = Math.min(moods.length - 2, Math.floor(time))
  const from = moods[index]
  const to = moods[index + 1]
  const amount = smooth(0.2, 0.96, time - index)
  for (const name of levelNames) {
    current.levels[name] = mix(from.levels[name], to.levels[name], amount)
  }
  for (const name of colorNames) {
    current.colors[name].copy(from.colors[name]).lerp(to.colors[name], amount)
  }
  return current
}
