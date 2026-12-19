import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/steering-wheel/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['circle', { cx: 12, cy: 12, r: 9 }],
  ['circle', { cx: 12, cy: 12, r: 2 }],
  ['path', { d: 'M3.5 10h6.5M14 10h6.5' }],
  ['path', { d: 'M12 14v7' }],
]

/**
 * A steering wheel.
 */
export const SteeringWheel = createAnimatedIcon({ name: 'SteeringWheel', iconNode, ...ownMotion })
