import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/drone/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['rect', { x: 9, y: 9, width: 6, height: 6, rx: 1 }],
  ['path', { d: 'M9 9L6 6M15 9l3-3M9 15l-3 3M15 15l3 3' }],
  ['circle', { cx: 5, cy: 5, r: 2 }],
  ['circle', { cx: 19, cy: 5, r: 2 }],
  ['circle', { cx: 5, cy: 19, r: 2 }],
  ['circle', { cx: 19, cy: 19, r: 2 }],
]

/**
 * A drone.
 */
export const Drone = createAnimatedIcon({ name: 'Drone', iconNode, ...ownMotion })
