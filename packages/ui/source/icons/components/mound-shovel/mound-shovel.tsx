import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/mound-shovel/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M2 21a10 5 0 0 1 20 0' }],
  ['path', { d: 'M14 16V4' }],
  ['path', { d: 'M11 3h6' }],
  ['path', { d: 'M11 16l3 3 3-3z' }],
]

/**
 * A shovel in a mound.
 */
export const MoundShovel = createAnimatedIcon({ name: 'MoundShovel', iconNode, ...ownMotion })
