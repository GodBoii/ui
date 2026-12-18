import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/mop-sparkles/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M10 3v10' }],
  ['path', { d: 'M6 13h8l2 8H4z' }],
  ['path', { d: 'M8 17v4M12 17v4' }],
  ['path', { d: 'M19 4v4M17 6h4' }],
  ['path', { d: 'M20 12v2M19 13h2' }],
]

/**
 * A clean floor.
 */
export const MopSparkles = createAnimatedIcon({ name: 'MopSparkles', iconNode, ...ownMotion })
