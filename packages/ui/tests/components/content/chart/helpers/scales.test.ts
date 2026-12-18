import { describe, expect, it } from 'vitest'

import {
  createBandScale,
  createLinearScale,
} from '../../../../../source/components/content/chart/helpers/scales.js'

describe('chart scales', () => {
  it('places bands with room between and around them', () => {
    const scale = createBandScale(4, 400, 0.3, 0.15)

    expect(scale.domain()).toEqual([0, 1, 2, 3])
    expect(scale.step()).toBeCloseTo(400 / (4 - 0.3 + 0.3))
    expect(scale.bandwidth()).toBeCloseTo(scale.step() * 0.7)
    expect(scale(0)).toBeCloseTo((400 - scale.step() * 3.7) / 2)
    expect(scale(2)).toBeCloseTo((scale(0) ?? 0) + scale.step() * 2)
  })

  it('does not place an index that is not a band', () => {
    const scale = createBandScale(3, 300, 0.3, 0.15)

    expect([scale(-1), scale(3), scale(0.5)]).toEqual([undefined, undefined, undefined])
    expect(createBandScale(0, 300, 0.3, 0.15).domain()).toEqual([])
  })

  it('maps the domain onto the range', () => {
    const scale = createLinearScale(0, 10, 200, 0)

    expect([scale(0), scale(5), scale(10)]).toEqual([200, 100, 0])
  })

  it('lists round ticks inside the domain', () => {
    expect(createLinearScale(0, 7.3, 200, 0).ticks(5)).toEqual([0, 2, 4, 6])
    expect(createLinearScale(0, 0.37, 200, 0).ticks(5)).toEqual([0, 0.1, 0.2, 0.3])
    expect(createLinearScale(-420, 980, 200, 0).ticks(3)).toEqual([0, 500])
    expect(createLinearScale(3, 3, 200, 0).ticks(5)).toEqual([3])
    expect(createLinearScale(0, 10, 200, 0).ticks(0)).toEqual([])
  })

  it('moves the ends of the domain out to round numbers', () => {
    expect(createLinearScale(0, 7.3, 200, 0).nice().domain()).toEqual([0, 8])
    expect(createLinearScale(0, 0.37, 200, 0).nice().domain()).toEqual([0, 0.4])
    expect(createLinearScale(-420, 980, 200, 0).nice().domain()).toEqual([-600, 1000])
  })
})
