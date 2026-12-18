import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/ratio/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['rect', { x: 2, y: 4, width: 12, height: 16, rx: 2 }],
  ['rect', { x: 16, y: 8, width: 6, height: 8, rx: 1 }],
]

/**
 * A ratio.
 */
export const Ratio = createAnimatedIcon({ name: 'Ratio', iconNode, ...ownMotion })
