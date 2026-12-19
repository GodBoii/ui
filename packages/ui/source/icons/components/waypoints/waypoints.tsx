import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/waypoints/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['circle', { cx: 12, cy: 4, r: 2 }],
  ['circle', { cx: 4, cy: 12, r: 2 }],
  ['circle', { cx: 20, cy: 12, r: 2 }],
  ['circle', { cx: 12, cy: 20, r: 2 }],
  ['path', { d: 'M10.5 5.5l-5 5M13.5 5.5l5 5M5.5 13.5l5 5M18.5 13.5l-5 5' }],
]

/**
 * Waypoints.
 */
export const Waypoints = createAnimatedIcon({ name: 'Waypoints', iconNode, ...ownMotion })
