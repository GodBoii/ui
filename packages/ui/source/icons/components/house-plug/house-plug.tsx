import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/house-plug/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'm4 11 8-7 8 7' }],
  ['path', { d: 'M6 10v9a1 1 0 0 0 1 1h10a1 1 0 0 0 1-1v-9' }],
  ['path', { d: 'M10.5 11v2' }],
  ['path', { d: 'M13.5 11v2' }],
  ['path', { d: 'M9.5 13h5v1.5a2.5 2.5 0 0 1-5 0z' }],
  ['path', { d: 'M12 17v3' }],
]

/**
 * Power at home.
 */
export const HousePlug = createAnimatedIcon({ name: 'HousePlug', iconNode, ...ownMotion })
