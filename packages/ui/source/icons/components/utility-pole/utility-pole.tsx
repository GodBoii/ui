import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/utility-pole/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M12 2v20' }],
  ['path', { d: 'M4 6h16M6 10h12' }],
  ['path', { d: 'M4 6v2M20 6v2M6 10v2M18 10v2' }],
]

/**
 * A utility pole.
 */
export const UtilityPole = createAnimatedIcon({ name: 'UtilityPole', iconNode, ...ownMotion })
