import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/layer-arrow-down/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M12 3l9 5-9 5-9-5z' }],
  ['path', { d: 'M12 16v6' }],
  ['path', { d: 'M9 19l3 3 3-3' }],
]

/**
 * Moves a layer down.
 */
export const LayerArrowDown = createAnimatedIcon({ name: 'LayerArrowDown', iconNode, ...ownMotion })
