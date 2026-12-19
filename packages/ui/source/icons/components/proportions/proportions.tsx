import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/proportions/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['rect', { x: 2, y: 4, width: 20, height: 16, rx: 2 }],
  ['path', { d: 'M12 4v16' }],
  ['path', { d: 'M12 12h10' }],
]

/**
 * Proportions.
 */
export const Proportions = createAnimatedIcon({ name: 'Proportions', iconNode, ...ownMotion })
