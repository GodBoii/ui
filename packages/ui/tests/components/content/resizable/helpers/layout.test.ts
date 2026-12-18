import { describe, expect, it } from 'vitest'

import {
  adjustLayoutByDelta,
  calculateAriaValues,
  calculateDefaultLayout,
  type Constraints,
  layoutsEqual,
  resizePanel,
  validateLayout,
} from '../../../../../source/components/content/resizable/helpers/layout.js'

function panel(id: string, options: Partial<Constraints> = {}): Constraints {
  return {
    collapsedSize: 0,
    collapsible: false,
    defaultSize: undefined,
    disabled: undefined,
    id,
    maxSize: 100,
    minSize: 0,
    ...options,
  }
}

const two = [panel('a', { minSize: 20 }), panel('b', { minSize: 20 })]
const three = [panel('a'), panel('b'), panel('c')]

function move(
  constraints: Constraints[],
  layout: { [id: string]: number },
  delta: number,
  pivots: [number, number] = [0, 1],
  trigger?: 'keyboard' | 'mouse-or-touch',
) {
  return adjustLayoutByDelta({
    constraints,
    delta,
    initialLayout: layout,
    pivots,
    previousLayout: layout,
    ...(trigger && { trigger }),
  })
}

describe('resizable layout', () => {
  it('shares what the panels without a size leave', () => {
    expect(
      calculateDefaultLayout([panel('a', { defaultSize: 30 }), panel('b'), panel('c')]),
    ).toEqual({
      a: 30,
      b: 35,
      c: 35,
    })
    expect(calculateDefaultLayout(three)).toEqual({ a: 33.333, b: 33.333, c: 33.333 })
  })

  it('keeps every panel inside its limits and the total at 100', () => {
    expect(validateLayout({ a: 10, b: 90 }, two)).toEqual({ a: 20, b: 80 })
    expect(validateLayout({ a: 1, b: 3 }, [panel('a'), panel('b')])).toEqual({ a: 25, b: 75 })
    expect(() => validateLayout({ a: 100 }, two)).toThrow('Invalid 2 panel layout')
  })

  it('moves the boundary and stops at the limits', () => {
    expect(move(two, { a: 50, b: 50 }, 10)).toEqual({ a: 60, b: 40 })
    expect(move(two, { a: 50, b: 50 }, -10)).toEqual({ a: 40, b: 60 })
    expect(move(two, { a: 50, b: 50 }, 90)).toEqual({ a: 80, b: 20 })
    expect(move(two, { a: 50, b: 50 }, -90)).toEqual({ a: 20, b: 80 })
  })

  it('takes the room from the panels after the next one when it has no more to give', () => {
    const layout = { a: 40, b: 30, c: 30 }

    expect(move([panel('a'), panel('b', { minSize: 25 }), panel('c')], layout, 15)).toEqual({
      a: 55,
      b: 25,
      c: 20,
    })
  })

  it('leaves the layout as it is when nothing can move', () => {
    const layout = { a: 80, b: 20 }

    expect(move(two, layout, 10)).toBe(layout)
    expect(move(two, layout, 0)).toBe(layout)
  })

  it('does not move a panel that is disabled', () => {
    const layout = { a: 50, b: 50 }

    expect(move([panel('a', { disabled: true }), panel('b')], layout, 10)).toBe(layout)
  })

  it('collapses a panel dragged more than half of the way below its smallest size', () => {
    const constraints = [panel('a', { collapsible: true, minSize: 20 }), panel('b')]

    expect(move(constraints, { a: 30, b: 70 }, -25, [0, 1], 'mouse-or-touch')).toEqual({
      a: 0,
      b: 100,
    })
    expect(move(constraints, { a: 30, b: 70 }, -15, [0, 1], 'mouse-or-touch')).toEqual({
      a: 20,
      b: 80,
    })
    expect(move(constraints, { a: 30, b: 70 }, -5, [0, 1], 'mouse-or-touch')).toEqual({
      a: 25,
      b: 75,
    })
  })

  it('opens a collapsed panel dragged past half of the way to its smallest size', () => {
    const constraints = [panel('a', { collapsible: true, minSize: 20 }), panel('b')]

    expect(move(constraints, { a: 0, b: 100 }, 4, [0, 1], 'mouse-or-touch')).toEqual({
      a: 0,
      b: 100,
    })
    expect(move(constraints, { a: 0, b: 100 }, 12, [0, 1], 'mouse-or-touch')).toEqual({
      a: 20,
      b: 80,
    })
  })

  it('collapses and opens a panel in one key press', () => {
    const constraints = [panel('a', { collapsible: true, minSize: 20 }), panel('b')]

    expect(move(constraints, { a: 20, b: 80 }, -5, [0, 1], 'keyboard')).toEqual({ a: 0, b: 100 })
    expect(move(constraints, { a: 0, b: 100 }, 5, [0, 1], 'keyboard')).toEqual({ a: 20, b: 80 })
  })

  it('tells how far a handle can go', () => {
    expect(calculateAriaValues({ a: 50, b: 50 }, two, 'a', 0)).toEqual({
      max: 80,
      min: 20,
      now: 50,
    })
    expect(
      calculateAriaValues(
        { a: 30, b: 70 },
        [panel('a', { collapsible: true, minSize: 20 }), panel('b')],
        'a',
        0,
      ),
    ).toEqual({ max: 100, min: 0, now: 30 })
  })

  it('compares layouts to three decimals', () => {
    expect(layoutsEqual({ a: 50.0001, b: 49.9999 }, { a: 50, b: 50 })).toBe(true)
    expect(layoutsEqual({ a: 50, b: 50 }, { a: 51, b: 49 })).toBe(false)
    expect(layoutsEqual({ a: 100 }, { a: 50, b: 50 })).toBe(false)
  })

  it('resizes a panel by taking the room from the ones around it', () => {
    expect(resizePanel(three, { a: 20, b: 30, c: 50 }, 'a', 40)).toEqual({ a: 40, b: 10, c: 50 })
    expect(resizePanel(three, { a: 20, b: 30, c: 50 }, 'c', 20)).toEqual({ a: 20, b: 60, c: 20 })
    expect(resizePanel(three, { a: 20, b: 30, c: 50 }, 'b', 50)).toEqual({ a: 20, b: 50, c: 30 })
  })

  it('does not resize a panel past what the others allow', () => {
    const constraints = [panel('a'), panel('b', { minSize: 40 })]

    expect(resizePanel(constraints, { a: 50, b: 50 }, 'a', 80)).toEqual({ a: 60, b: 40 })
  })
})
