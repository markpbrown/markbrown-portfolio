export const clamp = (value: number, min = 0, max = 1) => Math.min(max, Math.max(min, value))

export const mix = (from: number, to: number, amount: number) => from + (to - from) * amount

export const smooth = (start: number, end: number, value: number) => {
  const amount = clamp((value - start) / (end - start))
  return amount * amount * (3 - 2 * amount)
}

export const bell = (
  riseStart: number,
  riseEnd: number,
  fallStart: number,
  fallEnd: number,
  value: number,
) => smooth(riseStart, riseEnd, value) * (1 - smooth(fallStart, fallEnd, value))

export const mixAngle = (from: number, to: number, amount: number) =>
  from + Math.atan2(Math.sin(to - from), Math.cos(to - from)) * amount

export const approach = (rate: number, delta: number) => 1 - Math.exp(-delta * rate)

export const findRange = (position: number, count: number) => {
  const index = Math.min(count - 2, Math.floor(position))
  return { index, amount: position - index }
}
