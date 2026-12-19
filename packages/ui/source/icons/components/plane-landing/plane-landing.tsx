import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/plane-landing/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M2 21h20' }],
  ['path', { d: 'M4 9l2 1 2-5 2 1-1 5 8 4a1.5 1.5 0 0 1-1 3L4 13z' }],
]

/**
 * A plane that lands.
 */
export const PlaneLanding = createAnimatedIcon({ name: 'PlaneLanding', iconNode, ...ownMotion })
