import { isRightToLeft } from '../../helpers/is-right-to-left.js'

import type { DragOrientation } from './types.js'

/** Options for finding the index an item moves to with a keyboard key. */
export interface ReorderKeyTargetOptions {
  key: string
  index: number
  length: number
  orientation: DragOrientation
  rtl: boolean
  /** Whether Home and End jump to the ends. Defaults to `true`. */
  includeHomeEnd?: boolean | undefined
}

/**
 * Returns the target index for a reorder key, or `undefined` when the key does not move an item.
 * RTL mirrors the horizontal arrows like the rest of the library.
 */
export function getReorderTargetIndex({
  key,
  index,
  length,
  orientation,
  rtl,
  includeHomeEnd = true,
}: ReorderKeyTargetOptions): number | undefined {
  const horizontal = orientation === 'horizontal'
  let previousKey = 'ArrowUp'
  let nextKey = 'ArrowDown'

  if (horizontal) {
    ;[previousKey, nextKey] = rtl ? ['ArrowRight', 'ArrowLeft'] : ['ArrowLeft', 'ArrowRight']
  }

  const targets: { [key: string]: number } = {
    [previousKey]: index - 1,
    [nextKey]: index + 1,
    ...(includeHomeEnd ? { Home: 0, End: length - 1 } : {}),
  }

  return targets[key]
}

/** Returns a new list with one item moved to another index. */
export function reorderValues<TValue>(
  values: readonly TValue[],
  item: TValue,
  target: number,
): TValue[] {
  const next = values.filter((current) => current !== item)
  next.splice(target, 0, item)

  return next
}

/** Reads the writing direction of an element, or of the document when none is given. */
export function prefersRtl(element?: Element | null): boolean {
  return isRightToLeft(element ?? document.activeElement ?? document.documentElement)
}
