import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/bring-to-front/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['rect', { x: 8, y: 8, width: 8, height: 8, rx: 1 }],
  ['path', { d: 'M4 10V5a1 1 0 0 1 1-1h5' }],
  ['path', { d: 'M20 14v5a1 1 0 0 1-1 1h-5' }],
]

/**
 * Brings to the front.
 */
export const BringToFront = createAnimatedIcon({ name: 'BringToFront', iconNode, ...ownMotion })
