/*
 * Adapted from d3-scale and d3-array (https://d3js.org), which is ISC licensed.
 *
 * Copyright 2010-2026 Mike Bostock
 *
 * Permission to use, copy, modify, and/or distribute this software for any purpose with or without
 * fee is hereby granted, provided that the above copyright notice and this permission notice appear
 * in all copies.
 *
 * THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES WITH REGARD TO THIS
 * SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF MERCHANTABILITY AND FITNESS. IN NO EVENT SHALL THE
 * AUTHOR BE LIABLE FOR ANY SPECIAL, DIRECT, INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES
 * WHATSOEVER RESULTING FROM LOSS OF USE, DATA OR PROFITS, WHETHER IN AN ACTION OF CONTRACT,
 * NEGLIGENCE OR OTHER TORTIOUS ACTION, ARISING OUT OF OR IN CONNECTION WITH THE USE OR PERFORMANCE
 * OF THIS SOFTWARE.
 */

/** Spreads the first values of an axis over a width, as bars or points that keep a gap between them. */
export interface BandScale {
  (index: number): number | undefined
  /** The width of one band. */
  bandwidth: () => number
  /** The indexes it places, in order. */
  domain: () => number[]
  /** The distance from the start of one band to the start of the next. */
  step: () => number
}

/** Places `count` bands over `[0, width]`, with a share of a step left between and around them. */
export function createBandScale(
  count: number,
  width: number,
  paddingInner: number,
  paddingOuter: number,
): BandScale {
  const step = width / Math.max(1, count - paddingInner + paddingOuter * 2)
  const start = (width - step * (count - paddingInner)) * 0.5
  const bandwidth = step * (1 - paddingInner)
  const scale = (index: number): number | undefined =>
    Number.isInteger(index) && index >= 0 && index < count ? start + step * index : undefined

  return Object.assign(scale, {
    bandwidth: () => bandwidth,
    domain: () => Array.from({ length: count }, (_, index) => index),
    step: () => step,
  })
}

/** Maps a range of numbers onto a range of positions in a straight line. */
export interface LinearScale {
  (value: number): number
  /** The values at the start and the end of the axis. */
  domain: () => [number, number]
  /** The same scale with the ends of its domain moved out to round numbers. */
  nice: () => LinearScale
  /** Round values inside the domain, about `count` of them. */
  ticks: (count?: number) => number[]
}

const e10 = Math.sqrt(50)
const e5 = Math.sqrt(10)
const e2 = Math.sqrt(2)

/** The first and last step of the round values between two numbers, and the size of a step. */
function tickSpec(start: number, stop: number, count: number): [number, number, number] {
  const step = (stop - start) / Math.max(0, count)
  const power = Math.floor(Math.log10(step))
  const error = step / 10 ** power
  let factor = 1

  if (error >= e10) {
    factor = 10
  } else if (error >= e5) {
    factor = 5
  } else if (error >= e2) {
    factor = 2
  }

  let first: number
  let last: number
  let increment: number

  if (power < 0) {
    increment = 10 ** -power / factor
    first = Math.round(start * increment)
    last = Math.round(stop * increment)

    if (first / increment < start) {
      first += 1
    }

    if (last / increment > stop) {
      last -= 1
    }

    increment = -increment
  } else {
    increment = 10 ** power * factor
    first = Math.round(start / increment)
    last = Math.round(stop / increment)

    if (first * increment < start) {
      first += 1
    }

    if (last * increment > stop) {
      last -= 1
    }
  }

  if (last < first && count >= 0.5 && count < 2) {
    return tickSpec(start, stop, count * 2)
  }

  return [first, last, increment]
}

/** Round values from `start` to `stop`, about `count` of them. */
function tickValues(start: number, stop: number, count: number): number[] {
  if (!(count > 0)) {
    return []
  }

  if (start === stop) {
    return [start]
  }

  const [first, last, increment] = tickSpec(start, stop, count)

  if (!(last >= first)) {
    return []
  }

  return Array.from({ length: last - first + 1 }, (_, index) =>
    increment < 0 ? (first + index) / -increment : (first + index) * increment,
  )
}

/** Maps `[low, high]` onto `[from, to]`. */
export function createLinearScale(
  low: number,
  high: number,
  from: number,
  to: number,
): LinearScale {
  const scale = (value: number): number => {
    const share = (value - low) / (high - low)

    return from * (1 - share) + to * share
  }

  return Object.assign(scale, {
    domain: (): [number, number] => [low, high],
    nice: (): LinearScale => {
      let start = low
      let stop = high
      let previous: number | undefined

      for (let round = 0; round < 10; round += 1) {
        const [, , step] = tickSpec(start, stop, 10)

        if (step === previous) {
          return createLinearScale(start, stop, from, to)
        }

        if (step > 0) {
          start = Math.floor(start / step) * step
          stop = Math.ceil(stop / step) * step
        } else if (step < 0) {
          start = Math.ceil(start * step) / step
          stop = Math.floor(stop * step) / step
        } else {
          return createLinearScale(low, high, from, to)
        }

        previous = step
      }

      return createLinearScale(low, high, from, to)
    },
    ticks: (count = 10): number[] => tickValues(low, high, count),
  })
}
