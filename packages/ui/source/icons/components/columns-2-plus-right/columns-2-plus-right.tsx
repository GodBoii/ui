import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/columns-2-plus-right/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M17 10.1L17 14.9' }],
  ['path', { d: 'M14.6 12.5L19.4 12.5' }],
  ['path', { d: 'M12 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h7z' }],
  ['path', { d: 'M16 21h3a2 2 0 0 0 2-2v-3' }],
  ['path', { d: 'M21 9V5a2 2 0 0 0-2-2h-3' }],
]

/**
 * Adds a column on the right.
 */
export const Columns2PlusRight = createAnimatedIcon({
  name: 'Columns2PlusRight',
  iconNode,
  ...ownMotion,
})
