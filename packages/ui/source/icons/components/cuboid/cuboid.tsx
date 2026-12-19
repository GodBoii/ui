import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/cuboid/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M3 8l5-4h13v12l-5 4H3z' }],
  ['path', { d: 'M3 8h13v12' }],
  ['path', { d: 'M16 8l5-4' }],
]

/**
 * A cuboid.
 */
export const Cuboid = createAnimatedIcon({ name: 'Cuboid', iconNode, ...ownMotion })
