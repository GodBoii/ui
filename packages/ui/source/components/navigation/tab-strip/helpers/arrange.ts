import type { TabStripGroup } from '../types.js'

/** Puts the pinned tabs first, and the tabs of each group together where its first one is. */
export function arrange(
  order: readonly string[],
  pinned: readonly string[],
  groups: readonly TabStripGroup[],
): string[] {
  const loose = order.filter((value) => !pinned.includes(value))
  const groupOf = (value: string): TabStripGroup | undefined =>
    groups.find((group) => group.tabs.includes(value))
  const placed = new Set<string>()
  const result: string[] = []

  for (const value of loose) {
    const group = groupOf(value)

    if (!group) {
      result.push(value)
    } else if (!placed.has(group.value)) {
      placed.add(group.value)
      result.push(...loose.filter((other) => groupOf(other) === group))
    }
  }

  return [...order.filter((value) => pinned.includes(value)), ...result]
}

/** The tabs that closing the others, or those before or after one, leaves open except the pinned. */
export function closeTargets(
  order: readonly string[],
  pinned: readonly string[],
  value: string,
  scope: 'after' | 'before' | 'others',
): string[] {
  const index = order.indexOf(value)
  const candidates = {
    others: order.filter((other) => other !== value),
    before: order.slice(0, Math.max(index, 0)),
    after: order.slice(index + 1),
  }[scope]

  return candidates.filter((other) => !pinned.includes(other))
}
