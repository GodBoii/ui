import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/mosque/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M8 10a4 4 0 0 1 8 0v11H8z' }],
  ['path', { d: 'M12 6V3' }],
  ['path', { d: 'M3 21V10l1-2 1 2v11' }],
  ['path', { d: 'M19 21V10l1-2 1 2v11' }],
  ['path', { d: 'M2 21h20' }],
]

/**
 * A mosque.
 */
export const Mosque = createAnimatedIcon({ name: 'Mosque', iconNode, ...ownMotion })
