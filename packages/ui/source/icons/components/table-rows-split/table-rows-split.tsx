import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/table-rows-split/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M21 10L21 5A2 2 0 0 0 19 3L5 3A2 2 0 0 0 3 5L3 10' }],
  ['path', { d: 'M21 14L21 19A2 2 0 0 1 19 21L5 21A2 2 0 0 1 3 19L3 14' }],
  ['path', { d: 'M22 12L18 12M14 12L10 12M6 12L2 12' }],
]

/**
 * Splits rows.
 */
export const TableRowsSplit = createAnimatedIcon({ name: 'TableRowsSplit', iconNode, ...ownMotion })
