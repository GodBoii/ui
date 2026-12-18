import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/wheat-off/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M12 22V8' }],
  ['path', { d: 'M12 8c-2-1-3-3-3-5 2 1 3 3 3 5z' }],
  ['path', { d: 'M12 8c2-1 3-3 3-5-2 1-3 3-3 5z' }],
  ['path', { d: 'M12 14c-2-1-4-3-4-5 2 1 4 3 4 5z' }],
  ['path', { d: 'M12 14c2-1 4-3 4-5-2 1-4 3-4 5z' }],
  ['path', { d: 'M2 2l20 20' }],
]

/**
 * Gluten free.
 */
export const WheatOff = createAnimatedIcon({ name: 'WheatOff', iconNode, ...ownMotion })
