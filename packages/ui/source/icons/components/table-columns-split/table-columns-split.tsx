import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/table-columns-split/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M10 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h5' }],
  ['path', { d: 'M14 3h5a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-5' }],
  ['path', { d: 'M12 2v4M12 10v4M12 18v4' }],
]

/**
 * Splits columns.
 */
export const TableColumnsSplit = createAnimatedIcon({
  name: 'TableColumnsSplit',
  iconNode,
  ...ownMotion,
})
