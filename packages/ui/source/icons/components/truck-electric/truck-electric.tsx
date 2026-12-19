import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/truck-electric/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M5 17H4a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1h9a1 1 0 0 1 1 1v11H9' }],
  ['path', { d: 'M14 9h4l3 4v3a1 1 0 0 1-1 1h-1' }],
  ['path', { d: 'M14 17h1' }],
  ['path', { d: 'M8 7l-2 3h3l-2 3' }],
  ['circle', { cx: 7, cy: 17, r: 2 }],
  ['circle', { cx: 17, cy: 17, r: 2 }],
]

/**
 * An electric truck.
 */
export const TruckElectric = createAnimatedIcon({ name: 'TruckElectric', iconNode, ...ownMotion })
