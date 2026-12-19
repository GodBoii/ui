import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/table-cells-split/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['rect', { x: 3, y: 3, width: 18, height: 18, rx: 2 }],
  ['path', { d: 'M12 3v18' }],
  ['path', { d: 'M8 10l-2 2 2 2' }],
  ['path', { d: 'M16 10l2 2-2 2' }],
]

/**
 * Splits a cell.
 */
export const TableCellsSplit = createAnimatedIcon({
  name: 'TableCellsSplit',
  iconNode,
  ...ownMotion,
})
