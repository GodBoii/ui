import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/laser/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['rect', { x: 2, y: 9, width: 9, height: 6, rx: 1 }],
  ['path', { d: 'M11 12h11' }],
  ['path', { d: 'M15 8l2-2M15 16l2 2' }],
]

/**
 * A laser beam.
 */
export const Laser = createAnimatedIcon({ name: 'Laser', iconNode, ...ownMotion })
