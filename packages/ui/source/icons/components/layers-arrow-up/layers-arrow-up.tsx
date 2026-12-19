import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/layers-arrow-up/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M12 3l8 4-8 4-8-4z' }],
  ['path', { d: 'M4 11l8 4 8-4' }],
  ['path', { d: 'M4 15l8 4 3-1.5' }],
  ['path', { d: 'M19 22v-8' }],
  ['path', { d: 'M16 17l3-3 3 3' }],
]

/**
 * Moves layers up.
 */
export const LayersArrowUp = createAnimatedIcon({ name: 'LayersArrowUp', iconNode, ...ownMotion })
