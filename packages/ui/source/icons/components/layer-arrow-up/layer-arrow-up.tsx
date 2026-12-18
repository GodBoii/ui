import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/layer-arrow-up/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M12 10l9 5-9 5-9-5z' }],
  ['path', { d: 'M12 8V2' }],
  ['path', { d: 'M9 5l3-3 3 3' }],
]

/**
 * Moves a layer up.
 */
export const LayerArrowUp = createAnimatedIcon({ name: 'LayerArrowUp', iconNode, ...ownMotion })
