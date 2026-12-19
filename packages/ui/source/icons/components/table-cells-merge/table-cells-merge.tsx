import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/table-cells-merge/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['rect', { x: 3, y: 3, width: 18, height: 18, rx: 2 }],
  ['path', { d: 'M12 3v5' }],
  ['path', { d: 'M12 16v5' }],
  ['path', { d: 'M7 10l2 2-2 2' }],
  ['path', { d: 'M17 10l-2 2 2 2' }],
]

/**
 * Merges cells.
 */
export const TableCellsMerge = createAnimatedIcon({
  name: 'TableCellsMerge',
  iconNode,
  ...ownMotion,
})
