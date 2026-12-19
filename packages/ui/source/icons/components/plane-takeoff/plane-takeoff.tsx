import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/plane-takeoff/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M2 21h20' }],
  ['path', { d: 'M4 16l2 1 14-6a1.5 1.5 0 0 0-1.5-2.5L13 10 7 6 5 7l4 5-4 2-2-1z' }],
]

/**
 * A plane that takes off.
 */
export const PlaneTakeoff = createAnimatedIcon({ name: 'PlaneTakeoff', iconNode, ...ownMotion })
