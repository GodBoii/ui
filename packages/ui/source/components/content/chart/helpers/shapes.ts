/*
 * Adapted from d3-shape (https://d3js.org), which is ISC licensed.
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

/** Where the path of a shape is written to. */
interface Pen {
  bezierTo: (x1: number, y1: number, x2: number, y2: number, x: number, y: number) => void
  closePath: () => void
  lineTo: (x: number, y: number) => void
  moveTo: (x: number, y: number) => void
  text: () => string
}

// Numbers keep three decimals, so a path stays short.
const round = (value: number): string => String(Math.round(value * 1000) / 1000)

function createPen(): Pen {
  let path = ''
  let drawn = false

  return {
    bezierTo: (x1, y1, x2, y2, x, y) => {
      path += `C${round(x1)},${round(y1)},${round(x2)},${round(y2)},${round(x)},${round(y)}`
    },
    closePath: () => {
      if (drawn) {
        path += 'Z'
      }
    },
    lineTo: (x, y) => {
      path += `L${round(x)},${round(y)}`
    },
    moveTo: (x, y) => {
      drawn = true
      path += `M${round(x)},${round(y)}`
    },
    text: () => path,
  }
}

/** How the points of a line are joined. A shape tells it where its lines and areas start and end. */
interface Curve {
  areaEnd: () => void
  areaStart: () => void
  lineEnd: () => void
  lineStart: () => void
  point: (x: number, y: number) => void
}

type CurveName = 'linear' | 'monotone' | 'step'

/*
 * A line is drawn as a run of points between lineStart and lineEnd. An area draws a run along the
 * top, then back along the baseline; `line` says which of the two it is on, and 1 - line flips it.
 * NaN means a plain line, which is closed only when it holds a single point.
 */

function closesRun(line: number, points: number): boolean {
  return line === 1 || (line !== 0 && points === 1)
}

function createLinear(pen: Pen): Curve {
  let line = Number.NaN
  let points = 0

  return {
    areaEnd: () => {
      line = Number.NaN
    },
    areaStart: () => {
      line = 0
    },
    lineEnd: () => {
      if (closesRun(line, points)) {
        pen.closePath()
      }

      line = 1 - line
    },
    lineStart: () => {
      points = 0
    },
    point: (x, y) => {
      if (points === 0) {
        points = 1

        if (line === 1) {
          pen.lineTo(x, y)
        } else {
          pen.moveTo(x, y)
        }
      } else {
        points = 2
        pen.lineTo(x, y)
      }
    },
  }
}

function createStep(pen: Pen): Curve {
  let line = Number.NaN
  let points = 0
  let share = 0.5
  let x = Number.NaN
  let y = Number.NaN

  return {
    areaEnd: () => {
      line = Number.NaN
    },
    areaStart: () => {
      line = 0
    },
    lineEnd: () => {
      if (share > 0 && share < 1 && points === 2) {
        pen.lineTo(x, y)
      }

      if (closesRun(line, points)) {
        pen.closePath()
      }

      if (line >= 0) {
        share = 1 - share
        line = 1 - line
      }
    },
    lineStart: () => {
      x = Number.NaN
      y = Number.NaN
      points = 0
    },
    point: (nextX, nextY) => {
      if (points === 0) {
        points = 1

        if (line === 1) {
          pen.lineTo(nextX, nextY)
        } else {
          pen.moveTo(nextX, nextY)
        }
      } else {
        points = 2

        if (share <= 0) {
          pen.lineTo(x, nextY)
          pen.lineTo(nextX, nextY)
        } else {
          const middle = x * (1 - share) + nextX * share

          pen.lineTo(middle, y)
          pen.lineTo(middle, nextY)
        }
      }

      x = nextX
      y = nextY
    },
  }
}

function sign(value: number): number {
  return value < 0 ? -1 : 1
}

function createMonotone(pen: Pen): Curve {
  let line = Number.NaN
  let points = 0
  let x0 = Number.NaN
  let x1 = Number.NaN
  let y0 = Number.NaN
  let y1 = Number.NaN
  let tangent0 = Number.NaN

  // The slope at the point between two segments, never steeper than either of them allows.
  const slopeBetween = (x2: number, y2: number): number => {
    const h0 = x1 - x0
    const h1 = x2 - x1
    const s0 = (y1 - y0) / (h0 === 0 && h1 < 0 ? -0 : h0)
    const s1 = (y2 - y1) / (h1 === 0 && h0 < 0 ? -0 : h1)
    const p = (s0 * h1 + s1 * h0) / (h0 + h1)

    return (sign(s0) + sign(s1)) * Math.min(Math.abs(s0), Math.abs(s1), 0.5 * Math.abs(p)) || 0
  }

  // The slope at the end of a line, from the segment before it and the slope there.
  const slopeAtEnd = (tangent: number): number => {
    const h = x1 - x0

    return h ? ((3 * (y1 - y0)) / h - tangent) / 2 : tangent
  }

  const curveTo = (tangentStart: number, tangentEnd: number) => {
    const dx = (x1 - x0) / 3

    pen.bezierTo(x0 + dx, y0 + dx * tangentStart, x1 - dx, y1 - dx * tangentEnd, x1, y1)
  }

  return {
    areaEnd: () => {
      line = Number.NaN
    },
    areaStart: () => {
      line = 0
    },
    lineEnd: () => {
      if (points === 2) {
        pen.lineTo(x1, y1)
      } else if (points === 3) {
        curveTo(tangent0, slopeAtEnd(tangent0))
      }

      if (closesRun(line, points)) {
        pen.closePath()
      }

      line = 1 - line
    },
    lineStart: () => {
      x0 = Number.NaN
      x1 = Number.NaN
      y0 = Number.NaN
      y1 = Number.NaN
      tangent0 = Number.NaN
      points = 0
    },
    point: (x, y) => {
      let tangent1 = Number.NaN

      // Coincident points add nothing.
      if (x === x1 && y === y1) {
        return
      }

      if (points === 0) {
        points = 1

        if (line === 1) {
          pen.lineTo(x, y)
        } else {
          pen.moveTo(x, y)
        }
      } else if (points === 1) {
        points = 2
      } else if (points === 2) {
        points = 3
        tangent1 = slopeBetween(x, y)
        curveTo(slopeAtEnd(tangent1), tangent1)
      } else {
        tangent1 = slopeBetween(x, y)
        curveTo(tangent0, tangent1)
      }

      x0 = x1
      x1 = x
      y0 = y1
      y1 = y
      tangent0 = tangent1
    },
  }
}

const curves: { [name in CurveName]: (pen: Pen) => Curve } = {
  linear: createLinear,
  monotone: createMonotone,
  step: createStep,
}

export interface ShapePoint {
  readonly x: number
  /** Where the line is at this point, or null where it breaks. */
  readonly y: number | null
}

/** The runs of consecutive points that have a value. */
function splitRuns(points: readonly ShapePoint[]): { x: number; y: number }[][] {
  const runs: { x: number; y: number }[][] = []
  let run: { x: number; y: number }[] | undefined

  for (const { x, y } of points) {
    if (y === null) {
      run = undefined
    } else {
      if (!run) {
        run = []
        runs.push(run)
      }

      run.push({ x, y })
    }
  }

  return runs
}

/** The path of a line through the points, broken wherever a point has no value. */
export function drawLine(points: readonly ShapePoint[], curve: CurveName): string {
  const pen = createPen()
  const joined = curves[curve](pen)

  for (const run of splitRuns(points)) {
    joined.lineStart()

    for (const { x, y } of run) {
      joined.point(x, y)
    }

    joined.lineEnd()
  }

  return pen.text()
}

/** The path of the region between a line through the points and a baseline. */
export function drawArea(
  points: readonly ShapePoint[],
  baseline: number,
  curve: CurveName,
): string {
  const pen = createPen()
  const joined = curves[curve](pen)

  for (const run of splitRuns(points)) {
    joined.areaStart()
    joined.lineStart()

    for (const { x, y } of run) {
      joined.point(x, y)
    }

    joined.lineEnd()
    joined.lineStart()

    for (const { x } of [...run].reverse()) {
      joined.point(x, baseline)
    }

    joined.lineEnd()
    joined.areaEnd()
  }

  return pen.text()
}
