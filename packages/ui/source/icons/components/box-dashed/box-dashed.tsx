import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/box-dashed/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M12 3l3 1.5' }],
  ['path', { d: 'M18 6l2 1v3' }],
  ['path', { d: 'M20 14v3l-2 1' }],
  ['path', { d: 'M15 19.5 12 21l-3-1.5' }],
  ['path', { d: 'M6 18l-2-1v-3' }],
  ['path', { d: 'M4 10V7l2-1' }],
  ['path', { d: 'M9 4.5 12 3' }],
  ['path', { d: 'M4 7l8 4 8-4' }],
  ['path', { d: 'M12 11v4' }],
]

/**
 * A box that is not packed yet.
 */
export const BoxDashed = createAnimatedIcon({ name: 'BoxDashed', iconNode, ...ownMotion })
