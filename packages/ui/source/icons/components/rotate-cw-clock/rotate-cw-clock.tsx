import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/rotate-cw-clock/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M20 12a8 8 0 1 1-2.5-5.8' }],
  ['path', { d: 'M20 4v4.5h-4.5' }],
  ['path', { d: 'M12 8v4l2.5 1.5' }],
]

/**
 * Turns time forward.
 */
export const RotateCwClock = createAnimatedIcon({ name: 'RotateCwClock', iconNode, ...ownMotion })
