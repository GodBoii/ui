import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/tower-control/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M8 3h8l2 6H6z' }],
  ['path', { d: 'M9 9l-1 12h8l-1-12' }],
  ['path', { d: 'M4 21h16' }],
  ['path', { d: 'M12 3V1' }],
]

/**
 * An air traffic control tower.
 */
export const TowerControl = createAnimatedIcon({ name: 'TowerControl', iconNode, ...ownMotion })
