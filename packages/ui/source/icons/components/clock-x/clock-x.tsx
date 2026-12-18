import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/clock-x/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M21 12a9 9 0 1 0-9 9' }],
  ['path', { d: 'M12 7v5l3 2' }],
  ['path', { d: 'M16.7 16.7L20.3 20.3' }],
  ['path', { d: 'M20.3 16.7L16.7 20.3' }],
]

/**
 * A missed time.
 */
export const ClockX = createAnimatedIcon({ name: 'ClockX', iconNode, ...ownMotion })
