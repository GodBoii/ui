import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/satellite-dish/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M4 10a8 8 0 0 0 10 10z' }],
  ['path', { d: 'M9 15l4-4' }],
  ['path', { d: 'M16 4a4 4 0 0 1 4 4' }],
  ['path', { d: 'M16 1a7 7 0 0 1 7 7' }],
  ['circle', { cx: 14, cy: 10, r: 1.5 }],
]

/**
 * A satellite dish.
 */
export const SatelliteDish = createAnimatedIcon({ name: 'SatelliteDish', iconNode, ...ownMotion })
