import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/columns-2-plus-left/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M7 10.1L7 14.9' }],
  ['path', { d: 'M4.6 12.5L9.4 12.5' }],
  ['path', { d: 'M12 3h7a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-7z' }],
  ['path', { d: 'M8 21H5a2 2 0 0 1-2-2v-3' }],
  ['path', { d: 'M3 9V5a2 2 0 0 1 2-2h3' }],
]

/**
 * Adds a column on the left.
 */
export const Columns2PlusLeft = createAnimatedIcon({
  name: 'Columns2PlusLeft',
  iconNode,
  ...ownMotion,
})
