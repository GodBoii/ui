/*
 * Adapted from react-resizable-panels (https://github.com/bvaughn/react-resizable-panels), which is
 * MIT licensed.
 *
 * Copyright (c) 2018 Brian Vaughn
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

/** The share of the group each panel takes, as percentages, by the id of the panel. */
export interface Layout {
  [id: string]: number
}

/** What a panel allows, as percentages of the room the panels share. */
export interface Constraints {
  /** The share a collapsed panel keeps. */
  collapsedSize: number
  collapsible: boolean
  /** The size the panel starts at, when it says so. */
  defaultSize: number | undefined
  /** Keeps the panel at the size it has. */
  disabled: boolean | undefined
  id: string
  maxSize: number
  minSize: number
}

/** The way a change of the layout was asked for, which decides when a panel collapses or opens. */
export type LayoutTrigger = 'keyboard' | 'mouse-or-touch'

/** Layout numbers are compared to three decimals, so that rounding does not tell them apart. */
export function formatLayoutNumber(value: number): number {
  return Number.parseFloat(value.toFixed(3))
}

export function layoutNumbersEqual(actual: number, expected: number, minimumDelta = 0): boolean {
  return Math.abs(formatLayoutNumber(actual) - formatLayoutNumber(expected)) <= minimumDelta
}

export function compareLayoutNumbers(actual: number, expected: number): -1 | 0 | 1 {
  if (layoutNumbersEqual(actual, expected)) {
    return 0
  }

  return actual > expected ? 1 : -1
}

export function layoutsEqual(first: Layout, second: Layout): boolean {
  if (Object.keys(first).length !== Object.keys(second).length) {
    return false
  }

  return Object.keys(first).every((id) => {
    const other = second[id]

    return other !== undefined && compareLayoutNumbers(first[id] ?? 0, other) === 0
  })
}

/** The size a panel may take when it is asked for `size`, between its limits and collapsed or not. */
function validateSize(
  constraints: Constraints,
  previous: number,
  asked: number,
  overrideDisabled = false,
): number {
  const { collapsedSize, collapsible, disabled, maxSize, minSize } = constraints
  let size = asked

  if (disabled && !overrideDisabled) {
    return previous
  }

  if (compareLayoutNumbers(size, minSize) < 0) {
    if (collapsible) {
      const threshold = (minSize - collapsedSize) / 2
      const wasCollapsed = compareLayoutNumbers(previous, collapsedSize) <= 0
      const boundary = wasCollapsed ? collapsedSize + threshold : minSize - threshold
      const comparison = compareLayoutNumbers(size, boundary)

      size =
        compareLayoutNumbers(size, collapsedSize) <= 0 || comparison < 0 ? collapsedSize : minSize
    } else {
      size = minSize
    }
  }

  return formatLayoutNumber(Math.min(maxSize, size))
}

function sum(values: readonly number[]): number {
  return values.reduce((total, value) => total + value, 0)
}

/**
 * The layout with every panel inside its limits and the whole adding up to 100: what a layout asked
 * for becomes the nearest one the panels allow.
 */
export function validateLayout(layout: Layout, constraints: readonly Constraints[]): Layout {
  const previous = constraints.map(({ id }) => layout[id] ?? 0)
  const next = [...previous]
  const total = sum(next)

  if (Object.keys(layout).length !== constraints.length) {
    throw new Error(
      `Invalid ${String(constraints.length)} panel layout: ${Object.values(layout)
        .map((size) => `${String(size)}%`)
        .join(', ')}`,
    )
  }

  if (!layoutNumbersEqual(total, 100) && next.length > 0) {
    next.forEach((size, index) => {
      next[index] = (100 / total) * size
    })
  }

  let remaining = 0

  constraints.forEach((panel, index) => {
    const asked = next[index] ?? 0
    const allowed = validateSize(panel, previous[index] ?? 0, asked, true)

    if (asked !== allowed) {
      remaining += asked - allowed
      next[index] = allowed
    }
  })

  // The room left over goes to the first panels that take it.
  if (!layoutNumbersEqual(remaining, 0)) {
    for (const [index, panel] of constraints.entries()) {
      const before = next[index] ?? 0
      const allowed = validateSize(panel, before, before + remaining, true)

      if (before !== allowed) {
        remaining -= allowed - before
        next[index] = allowed

        if (layoutNumbersEqual(remaining, 0)) {
          break
        }
      }
    }
  }

  return Object.fromEntries(constraints.map(({ id }, index) => [id, next[index] ?? 0]))
}

/** The layout where panels without a size share what the others leave. */
export function calculateDefaultLayout(constraints: readonly Constraints[]): Layout {
  const layout: Layout = {}
  let total = 0
  let explicit = 0

  for (const { defaultSize, id } of constraints) {
    if (defaultSize !== undefined) {
      explicit += 1
      layout[id] = formatLayoutNumber(defaultSize)
      total += layout[id]
    }
  }

  const rest = constraints.length - explicit

  if (rest !== 0) {
    const size = formatLayoutNumber((100 - total) / rest)

    for (const { defaultSize, id } of constraints) {
      if (defaultSize === undefined) {
        layout[id] = size
      }
    }
  }

  return Object.fromEntries(constraints.map(({ id }) => [id, layout[id] ?? 0]))
}

function itemAt(constraints: readonly Constraints[], index: number): Constraints {
  const item = constraints[index]

  if (!item) {
    throw new Error(`Panel constraints not found for index ${String(index)}`)
  }

  return item
}

/**
 * Moves the boundary between two panels by `delta` percent: the panels on one side grow and the
 * ones on the other give up room one after another, each to the most its limits allow.
 */
export function adjustLayoutByDelta({
  constraints,
  delta: requested,
  initialLayout,
  overrideDisabled = false,
  pivots,
  previousLayout,
  trigger,
}: {
  constraints: readonly Constraints[]
  delta: number
  initialLayout: Layout
  pivots: readonly [number, number]
  previousLayout: Layout
  overrideDisabled?: boolean
  trigger?: LayoutTrigger
}): Layout {
  if (layoutNumbersEqual(requested, 0)) {
    return initialLayout
  }

  const initial = constraints.map(({ id }) => initialLayout[id] ?? 0)
  const previous = constraints.map(({ id }) => previousLayout[id] ?? 0)
  const next = [...initial]
  const [firstPivot, secondPivot] = pivots
  let delta = requested
  let applied = 0

  if (trigger === 'keyboard') {
    // A key moves a collapsed panel out to its smallest size, and a panel at its smallest to its
    // collapsed one, in a single press.
    const openingIndex = delta < 0 ? secondPivot : firstPivot
    const opening = itemAt(constraints, openingIndex)
    const openingSize = initial[openingIndex] ?? 0

    if (opening.collapsible && layoutNumbersEqual(openingSize, opening.collapsedSize)) {
      const local = opening.minSize - openingSize

      if (compareLayoutNumbers(local, Math.abs(delta)) > 0) {
        delta = delta < 0 ? 0 - local : local
      }
    }

    const closingIndex = delta < 0 ? firstPivot : secondPivot
    const closing = itemAt(constraints, closingIndex)
    const closingSize = initial[closingIndex] ?? 0

    if (closing.collapsible && layoutNumbersEqual(closingSize, closing.minSize)) {
      const local = closingSize - closing.collapsedSize

      if (compareLayoutNumbers(local, Math.abs(delta)) > 0) {
        delta = delta < 0 ? 0 - local : local
      }
    }
  } else {
    // Dragging a collapsed panel past half of the way to its smallest size opens it.
    const index = delta < 0 ? secondPivot : firstPivot
    const panel = itemAt(constraints, index)
    const before = initial[index] ?? 0

    if (panel.collapsible && compareLayoutNumbers(before, panel.minSize) < 0) {
      const gap = panel.minSize - panel.collapsedSize
      const threshold = gap / 2

      if (compareLayoutNumbers(before + Math.abs(delta), panel.minSize) < 0) {
        const comparison = compareLayoutNumbers(Math.abs(delta), threshold)

        if (comparison > 0 || (comparison === 0 && delta < 0)) {
          delta = delta < 0 ? -gap : gap
        } else {
          delta = 0
        }
      }
    }
  }

  // What the panels on the growing side can take, which caps the change.
  const direction = delta < 0 ? 1 : -1
  let index = delta < 0 ? secondPivot : firstPivot
  let available = 0

  for (;;) {
    const before = initial[index] ?? 0

    available += validateSize(itemAt(constraints, index), before, 100, overrideDisabled) - before
    index += direction

    if (index < 0 || index >= constraints.length) {
      break
    }
  }

  const capped = Math.min(Math.abs(delta), Math.abs(available))

  delta = delta < 0 ? 0 - capped : capped

  // The room that one side gains is taken from the other side.
  index = delta < 0 ? firstPivot : secondPivot

  while (index >= 0 && index < constraints.length) {
    const remaining = Math.abs(delta) - Math.abs(applied)
    const before = initial[index] ?? 0
    const allowed = validateSize(
      itemAt(constraints, index),
      before,
      before - remaining,
      overrideDisabled,
    )

    if (!layoutNumbersEqual(before, allowed)) {
      applied += before - allowed
      next[index] = allowed

      if (compareLayoutNumbers(applied, Math.abs(delta)) >= 0) {
        break
      }
    }

    index += delta < 0 ? -1 : 1
  }

  // Nothing could move, so the layout stays as it was.
  if (previous.every((size, position) => size === next[position])) {
    return previousLayout
  }

  const pivot = delta < 0 ? secondPivot : firstPivot
  const before = initial[pivot] ?? 0
  const asked = before + applied
  const allowed = validateSize(itemAt(constraints, pivot), before, asked, overrideDisabled)

  next[pivot] = allowed

  // A panel that opened or closed took more or less than it was asked for: the rest moves on.
  if (!layoutNumbersEqual(allowed, asked)) {
    let remaining = asked - allowed

    index = delta < 0 ? secondPivot : firstPivot

    while (index >= 0 && index < constraints.length) {
      const current = next[index] ?? 0
      const moved = validateSize(
        itemAt(constraints, index),
        current,
        current + remaining,
        overrideDisabled,
      )

      if (!layoutNumbersEqual(current, moved)) {
        remaining -= moved - current
        next[index] = moved
      }

      if (layoutNumbersEqual(remaining, 0)) {
        break
      }

      index += delta > 0 ? -1 : 1
    }
  }

  // A layout that does not add up cannot be applied, so the last good one stays.
  if (!layoutNumbersEqual(sum(next), 100, 0.1)) {
    return previousLayout
  }

  return Object.fromEntries(constraints.map(({ id }, position) => [id, next[position] ?? 0]))
}

/** What a handle tells assistive technology about the panel before it: its size and its limits. */
export function calculateAriaValues(
  layout: Layout,
  constraints: readonly Constraints[],
  itemId: string,
  itemIndex: number,
): { max: number | undefined; min: number | undefined; now: number } {
  const size = layout[itemId] ?? 0
  const panel = constraints.find(({ id }) => id === itemId)

  if (!panel) {
    return { max: undefined, min: undefined, now: size }
  }

  const pivots = [itemIndex, itemIndex + 1] as const
  const reach = (target: number) =>
    validateLayout(
      adjustLayoutByDelta({
        constraints,
        delta: target - size,
        initialLayout: layout,
        pivots,
        previousLayout: layout,
      }),
      constraints,
    )[itemId]

  return {
    max: reach(panel.maxSize),
    min: reach(panel.collapsible ? panel.collapsedSize : panel.minSize),
    now: size,
  }
}

function isCollapsed(panel: Constraints, layout: Layout): boolean {
  return panel.collapsible && layoutNumbersEqual(layout[panel.id] ?? 0, panel.collapsedSize)
}

/** Whether a layout collapses or opens a panel other than `id`. */
function changesOthers(
  constraints: readonly Constraints[],
  id: string,
  previous: Layout,
  next: Layout,
): boolean {
  return constraints.some(
    (panel) => panel.id !== id && isCollapsed(panel, previous) !== isCollapsed(panel, next),
  )
}

/**
 * The layout where the panel `id` is `size`, taking the room from the panels around it, or giving
 * it to them, the nearest first.
 */
export function resizePanel(
  constraints: readonly Constraints[],
  previousLayout: Layout,
  id: string,
  size: number,
): Layout {
  const index = constraints.findIndex((panel) => panel.id === id)
  const panel = constraints[index]

  if (!panel) {
    throw new Error(`Panel constraints not found for Panel ${id}`)
  }

  const before = previousLayout[id] ?? 0
  const first = index === 0
  const last = index === constraints.length - 1
  const earlier = constraints.slice(0, index)
  const allEarlierCollapsed =
    last && size < before && (first || earlier.every((other) => isCollapsed(other, previousLayout)))

  // The last panel keeps whatever the collapsed ones before it leave.
  if (allEarlierCollapsed) {
    const taken = sum(earlier.map((other) => previousLayout[other.id] ?? 0))

    return { ...previousLayout, [id]: formatLayoutNumber(100 - taken) }
  }

  // First, the nearest panels take or give the room, never past their limits.
  const target = validateSize(panel, before, size, true)
  const fitted: Layout = { ...previousLayout }
  let remaining = target - before
  let steps = [1, -1]

  if (first) {
    steps = [1]
  } else if (last) {
    steps = [-1]
  }

  for (const step of steps) {
    for (
      let current = index + step;
      current >= 0 && current < constraints.length && !layoutNumbersEqual(remaining, 0);
      current += step
    ) {
      const other = itemAt(constraints, current)
      const otherSize = fitted[other.id] ?? 0

      if (
        isCollapsed(other, fitted) ||
        (remaining > 0
          ? compareLayoutNumbers(otherSize, other.minSize) <= 0
          : compareLayoutNumbers(otherSize, other.maxSize) >= 0)
      ) {
        continue
      }

      const moved =
        remaining > 0
          ? Math.max(other.minSize, otherSize - remaining)
          : Math.min(other.maxSize, otherSize - remaining)

      remaining -= otherSize - moved
      fitted[other.id] = formatLayoutNumber(moved)
    }
  }

  fitted[id] = formatLayoutNumber(target - remaining)

  if (layoutNumbersEqual(remaining, 0)) {
    return fitted
  }

  // Otherwise the change may collapse or open the panels beside it.
  const against = (side: 'after' | 'before', layout: Layout, change: number): Layout => {
    const step = side === 'after' ? 1 : -1
    const find = (accepts: (other: Constraints) => boolean): number | undefined => {
      for (
        let current = index + step;
        current >= 0 && current < constraints.length;
        current += step
      ) {
        const other = itemAt(constraints, current)

        if (!isCollapsed(other, layout) && accepts(other)) {
          return current
        }
      }

      return undefined
    }

    const partner =
      find((other) =>
        change > 0
          ? compareLayoutNumbers(layout[other.id] ?? 0, other.minSize) > 0
          : compareLayoutNumbers(layout[other.id] ?? 0, other.maxSize) < 0,
      ) ??
      find(() => true) ??
      index + step

    return adjustLayoutByDelta({
      constraints,
      delta: side === 'after' ? change : -change,
      initialLayout: layout,
      overrideDisabled: true,
      pivots: side === 'after' ? [index, partner] : [partner, index],
      previousLayout: layout,
    })
  }

  if (first || last) {
    return against(last ? 'before' : 'after', previousLayout, size - before)
  }

  // A panel in the middle can take room from both sides.
  const bothSides = (firstSide: 'after' | 'before'): Layout => {
    const layout = against(firstSide, previousLayout, size - before)
    const rest = size - (layout[id] ?? 0)

    return layoutNumbersEqual(rest, 0)
      ? layout
      : against(firstSide === 'after' ? 'before' : 'after', layout, rest)
  }

  const afterLayout = bothSides('after')

  if (changesOthers(constraints, id, previousLayout, afterLayout)) {
    const beforeLayout = bothSides('before')

    if (!changesOthers(constraints, id, previousLayout, beforeLayout)) {
      return beforeLayout
    }
  }

  return afterLayout
}
