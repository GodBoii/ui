import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/pilcrow-right/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M10 3v11' }],
  ['path', { d: 'M14 3v11' }],
  ['path', { d: 'M18 3H9a4 4 0 0 0 0 8h1' }],
  ['path', { d: 'M3 18h17' }],
  ['path', { d: 'M17 15l3 3-3 3' }],
]

/**
 * A paragraph that reads to the right.
 */
export const PilcrowRight = createAnimatedIcon({ name: 'PilcrowRight', iconNode, ...ownMotion })
