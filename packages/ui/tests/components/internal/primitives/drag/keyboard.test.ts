import { describe, expect, it } from 'vitest'

import {
  getReorderTargetIndex,
  reorderValues,
} from '../../../../../source/components/internal/primitives/drag/keyboard.js'

describe('drag keyboard helpers', () => {
  it('maps vertical arrow keys to the previous and next index', () => {
    const options = { index: 1, length: 3, orientation: 'vertical' as const, rtl: false }

    expect(getReorderTargetIndex({ ...options, key: 'ArrowUp' })).toBe(0)
    expect(getReorderTargetIndex({ ...options, key: 'ArrowDown' })).toBe(2)
    expect(getReorderTargetIndex({ ...options, key: 'Home' })).toBe(0)
    expect(getReorderTargetIndex({ ...options, key: 'End' })).toBe(2)
    expect(getReorderTargetIndex({ ...options, key: 'Enter' })).toBeUndefined()
  })

  it('mirrors horizontal arrows for RTL, and can leave out Home and End', () => {
    const options = { index: 1, length: 3, orientation: 'horizontal' as const, rtl: true }

    expect(getReorderTargetIndex({ ...options, key: 'ArrowRight' })).toBe(0)
    expect(getReorderTargetIndex({ ...options, key: 'ArrowLeft' })).toBe(2)
    expect(getReorderTargetIndex({ ...options, key: 'End', includeHomeEnd: false })).toBeUndefined()
  })

  it('moves one value without changing the source array', () => {
    const values = ['one', 'two', 'three']

    expect(reorderValues(values, 'one', 2)).toEqual(['two', 'three', 'one'])
    expect(values).toEqual(['one', 'two', 'three'])
  })
})
