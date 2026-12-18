import { describe, expect, it } from 'vitest'

import {
  getStrokeOutline,
  type StrokeInput,
} from '../../../../../source/components/fields/signature-pad/helpers/stroke.js'

const options = { last: true, size: 8, thinning: 0.6 }

function outline(points: readonly StrokeInput[], simulatePressure: boolean) {
  const result = getStrokeOutline(points, { ...options, simulatePressure })
  const round = ([x = 0, y = 0]: readonly number[]) => [Number(x.toFixed(2)), Number(y.toFixed(2))]

  return {
    count: result.length,
    first: result.slice(0, 3).map(round),
    end: round(result.at(-1) ?? []),
  }
}

// The values come from the stroke of the library this was adapted from.
describe('stroke outline', () => {
  it('draws nothing without points or a size', () => {
    expect(getStrokeOutline([], { ...options, simulatePressure: true })).toEqual([])
    expect(getStrokeOutline([[1, 1]], { ...options, simulatePressure: true, size: 0 })).toEqual([])
  })

  it('outlines a line whose width follows its speed', () => {
    expect(
      outline(
        [
          [10, 10, 0.5],
          [20, 18, 0.5],
          [34, 22, 0.5],
          [50, 20, 0.5],
          [66, 12, 0.5],
          [80, 10, 0.5],
        ],
        true,
      ),
    ).toEqual({
      count: 52,
      first: [
        [11.31, 7.38],
        [24.9, 14.59],
        [39.08, 16.4],
      ],
      end: [11.31, 7.38],
    })
  })

  it('outlines a line whose width follows the pressure', () => {
    expect(
      outline(
        [
          [10, 10, 0.2],
          [30, 12, 0.6],
          [50, 30, 0.9],
          [70, 28, 0.4],
        ],
        false,
      ),
    ).toEqual({
      count: 50,
      first: [
        [10.25, 7.45],
        [22.18, 6.78],
        [40.98, 16.98],
      ],
      end: [10.25, 7.45],
    })
  })

  it('makes a dash and a dot out of two points and one', () => {
    expect(
      outline(
        [
          [10, 10, 0.5],
          [40, 10, 0.5],
        ],
        true,
      ),
    ).toEqual({
      count: 50,
      first: [
        [10, 6.86],
        [18.63, 7.28],
        [26.6, 7.58],
      ],
      end: [10, 6.86],
    })
    expect(outline([[40, 40, 0.5]], true)).toEqual({
      count: 44,
      first: [
        [43.91, 38.09],
        [44.68, 39.17],
        [45.07, 40.45],
      ],
      end: [41.91, 36.09],
    })
  })

  it('rounds a sharp turn with a cap', () => {
    expect(
      outline(
        [
          [10, 10, 0.5],
          [40, 10, 0.5],
          [12, 14, 0.5],
        ],
        true,
      ),
    ).toEqual({
      count: 74,
      first: [
        [10, 6.61],
        [27.25, 7.11],
        [27.94, 7.19],
      ],
      end: [10, 6.61],
    })
  })
})
