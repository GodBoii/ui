import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/package-2/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M3 8l2-5h14l2 5v12a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1z' }],
  ['path', { d: 'M3 8h18' }],
  ['path', { d: 'M10 3v8l2-1 2 1V3' }],
]

/**
 * A sealed package.
 */
export const Package2 = createAnimatedIcon({ name: 'Package2', iconNode, ...ownMotion })
