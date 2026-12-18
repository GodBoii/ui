/*
 * Adapted from perfect-freehand (https://github.com/steveruizok/perfect-freehand), which is MIT
 * licensed.
 *
 * Copyright (c) 2021 Stephen Ruiz Ltd
 *
 * Permission is hereby granted, free of charge, to any person obtaining a copy of this software and
 * associated documentation files (the "Software"), to deal in the Software without restriction,
 * including without limitation the rights to use, copy, modify, merge, publish, distribute,
 * sublicense, and/or sell copies of the Software, and to permit persons to whom the Software is
 * furnished to do so, subject to the following conditions:
 *
 * The above copyright notice and this permission notice shall be included in all copies or
 * substantial portions of the Software.
 *
 * THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT
 * NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND
 * NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM,
 * DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT
 * OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.
 */

type Vector = [number, number]

/** A point of the stroke, as a position and how hard the pen pressed there. */
export type StrokeInput = readonly [x: number, y: number, pressure?: number]

interface StrokeOptions {
  /** Whether the points are a finished stroke, so that the last one is kept as it was drawn. */
  last: boolean
  /** The width of the stroke, before pressure changes it. */
  size: number
  /** Works the pressure out from how fast the line goes, as when it has none. */
  simulatePressure: boolean
  /** How much pressure changes the width, from 0 to 1. */
  thinning: number
}

interface SmoothPoint {
  distance: number
  point: Vector
  pressure: number
  runningLength: number
  vector: Vector
}

const rateOfPressureChange = 0.275
// Slightly more than half a turn, because an exact one draws artifacts in some browsers.
const halfTurn = Math.PI + 0.0001
const capSegments = 13
const endCapSegments = 29
const endNoise = 3
const minimumRadius = 0.01
const streamline = 0.5
const smoothing = 0.5

const add = (a: Vector, b: Vector): Vector => [a[0] + b[0], a[1] + b[1]]
const subtract = (a: Vector, b: Vector): Vector => [a[0] - b[0], a[1] - b[1]]
const scale = (a: Vector, n: number): Vector => [a[0] * n, a[1] * n]
const perpendicular = (a: Vector): Vector => [a[1], -a[0]]
const dot = (a: Vector, b: Vector): number => a[0] * b[0] + a[1] * b[1]
const unit = (a: Vector): Vector => {
  const length = Math.hypot(a[0], a[1])

  return [a[0] / length, a[1] / length]
}

const distance2 = (a: Vector, b: Vector): number => (a[0] - b[0]) ** 2 + (a[1] - b[1]) ** 2
const between = (a: Vector, b: Vector, t: number): Vector => add(a, scale(subtract(b, a), t))

function rotateAround(point: Vector, center: Vector, angle: number): Vector {
  const sin = Math.sin(angle)
  const cos = Math.cos(angle)
  const x = point[0] - center[0]
  const y = point[1] - center[1]

  return [x * cos - y * sin + center[0], x * sin + y * cos + center[1]]
}

function isPressure(pressure: number | undefined): pressure is number {
  return pressure !== undefined && pressure >= 0
}

/** The pressure after a step of `distance`, which gets lighter the faster the line goes. */
function simulate(previous: number, distance: number, size: number): number {
  const speed = Math.min(1, distance / size)
  const rest = Math.min(1, 1 - speed)

  return Math.min(1, previous + (rest - previous) * (speed * rateOfPressureChange))
}

/** Smooths the points and measures each step, skipping the ones too close to count. */
function smooth(input: readonly StrokeInput[], size: number, last: boolean): SmoothPoint[] {
  const first = input[0]

  if (!first) {
    return []
  }

  const share = 0.15 + (1 - streamline) * 0.85
  let points: StrokeInput[] = [...input]

  // Two points would draw a dash, so the line between them gets more.
  if (points.length === 2) {
    const [start = first, end = first] = points
    points = [start]

    for (let step = 1; step < 5; step += 1) {
      const [x, y] = between([start[0], start[1]], [end[0], end[1]], step / 4)

      points.push([x, y])
    }
  }

  // A single point gets a second one, a pixel away.
  if (points.length === 1) {
    points = [
      first,
      first[2] === undefined
        ? [first[0] + 1, first[1] + 1]
        : [first[0] + 1, first[1] + 1, first[2]],
    ]
  }

  const begin = points[0] ?? first
  const smoothed: SmoothPoint[] = [
    {
      distance: 0,
      point: [begin[0], begin[1]],
      pressure: isPressure(begin[2]) ? begin[2] : 0.25,
      runningLength: 0,
      vector: [1, 1],
    },
  ]
  let reachedMinimum = false
  let runningLength = 0
  let previous = smoothed[0]
  const end = points.length - 1

  for (let index = 1; index < points.length; index += 1) {
    const current = points[index]

    if (!current || !previous) {
      continue
    }

    const point: Vector =
      last && index === end
        ? [current[0], current[1]]
        : between(previous.point, [current[0], current[1]], share)

    if (previous.point[0] === point[0] && previous.point[1] === point[1]) {
      continue
    }

    const step = Math.hypot(point[1] - previous.point[1], point[0] - previous.point[0])

    runningLength += step

    // The start waits until the line is far enough from where it began, to leave out the noise.
    if (index < end && !reachedMinimum) {
      if (runningLength < size) {
        continue
      }

      reachedMinimum = true
    }

    previous = {
      distance: step,
      point,
      pressure: isPressure(current[2]) ? current[2] : 0.5,
      runningLength,
      vector: unit(subtract(previous.point, point)),
    }
    smoothed.push(previous)
  }

  const second = smoothed[1]

  if (smoothed[0]) {
    smoothed[0].vector = second?.vector ?? [0, 0]
  }

  return smoothed
}

/** The pressure at the start, averaged over the first points so that a slow start is not fat. */
function startPressure(points: readonly SmoothPoint[], simulated: boolean, size: number): number {
  return points.slice(0, 10).reduce((average, { distance, pressure }) => {
    const next = simulated ? simulate(average, distance, size) : pressure

    return (average + next) / 2
  }, points[0]?.pressure ?? 0)
}

/**
 * The polygon around a line drawn with a pen, as points: wider where the pen pressed harder or went
 * slower, with round ends.
 */
export function getStrokeOutline(
  input: readonly StrokeInput[],
  { last, simulatePressure, size, thinning }: StrokeOptions,
): [number, number][] {
  const points = smooth(input, size, last)
  const firstPoint = points[0]
  const lastSmooth = points.at(-1)

  if (!firstPoint || !lastSmooth || size <= 0) {
    return []
  }

  const totalLength = lastSmooth.runningLength
  const minimumDistance = (size * smoothing) ** 2
  const radiusOf = (pressure: number) => size * (0.5 - thinning * (0.5 - pressure))
  const left: Vector[] = []
  const right: Vector[] = []
  let previousPressure = startPressure(points, simulatePressure, size)
  let radius = radiusOf(lastSmooth.pressure)
  let firstRadius: number | undefined
  let previousVector = firstPoint.vector
  let previousLeft = firstPoint.point
  let previousRight = previousLeft
  let tempLeft = previousLeft
  let tempRight = previousRight
  let afterSharpCorner = false

  for (const [index, current] of points.entries()) {
    const { distance, point, runningLength, vector } = current
    let { pressure } = current
    const isLast = index === points.length - 1

    // Noise at the end of the line is left out.
    if (!isLast && totalLength - runningLength < endNoise) {
      continue
    }

    if (thinning) {
      if (simulatePressure) {
        pressure = simulate(previousPressure, distance, size)
      }

      radius = radiusOf(pressure)
    } else {
      radius = size / 2
    }

    firstRadius ??= radius
    radius = Math.max(minimumRadius, radius)

    const nextVector = (isLast ? current : (points[index + 1] ?? current)).vector
    const nextDot = isLast ? 1 : dot(vector, nextVector)
    const isSharpCorner = dot(vector, previousVector) < 0 && !afterSharpCorner
    const nextIsSharp = nextDot < 0

    // A sharp corner gets a round cap, and the line goes on from there.
    if (isSharpCorner || nextIsSharp) {
      const offset = scale(perpendicular(previousVector), radius)

      for (let t = 0; t <= 1; t += 1 / capSegments) {
        tempLeft = rotateAround(subtract(point, offset), point, halfTurn * t)
        left.push(tempLeft)
        tempRight = rotateAround(add(point, offset), point, halfTurn * -t)
        right.push(tempRight)
      }

      previousLeft = tempLeft
      previousRight = tempRight

      if (nextIsSharp) {
        afterSharpCorner = true
      }

      continue
    }

    afterSharpCorner = false

    if (isLast) {
      const offset = scale(perpendicular(vector), radius)

      left.push(subtract(point, offset))
      right.push(add(point, offset))
      continue
    }

    // A point joins a side only when it is far enough from the one before, or the line just began.
    const offset = scale(perpendicular(between(nextVector, vector, nextDot)), radius)

    tempLeft = subtract(point, offset)

    if (index <= 1 || distance2(previousLeft, tempLeft) > minimumDistance) {
      left.push(tempLeft)
      previousLeft = tempLeft
    }

    tempRight = add(point, offset)

    if (index <= 1 || distance2(previousRight, tempRight) > minimumDistance) {
      right.push(tempRight)
      previousRight = tempRight
    }

    previousPressure = pressure
    previousVector = vector
  }

  const start: Vector = [firstPoint.point[0], firstPoint.point[1]]
  const end: Vector =
    points.length > 1 ? [lastSmooth.point[0], lastSmooth.point[1]] : add(firstPoint.point, [1, 1])

  // A dot, for a stroke of one point.
  if (points.length === 1) {
    const from = add(
      start,
      scale(unit(perpendicular(subtract(start, add(start, [1, 1])))), -(firstRadius ?? radius)),
    )
    const dotPoints: Vector[] = []

    for (let t = 1 / capSegments; t <= 1; t += 1 / capSegments) {
      dotPoints.push(rotateAround(from, start, halfTurn * 2 * t))
    }

    return dotPoints
  }

  const startCap: Vector[] = []
  const endCap: Vector[] = []
  const rightStart = right[0]

  if (rightStart) {
    for (let t = 1 / capSegments; t <= 1; t += 1 / capSegments) {
      startCap.push(rotateAround(rightStart, start, halfTurn * t))
    }
  }

  const direction = perpendicular(scale(lastSmooth.vector, -1))
  const around = add(end, scale(direction, radius))

  // One and a half turns, to handle a sharp turn at the end.
  for (let t = 1 / endCapSegments; t < 1; t += 1 / endCapSegments) {
    endCap.push(rotateAround(around, end, halfTurn * 3 * t))
  }

  return [...left, ...endCap, ...[...right].reverse(), ...startCap]
}
