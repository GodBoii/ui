import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/church/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M12 2v4M10 4h4' }],
  ['path', { d: 'M5 21V10l7-4 7 4v11' }],
  ['path', { d: 'M3 21h18' }],
  ['path', { d: 'M10 21v-4a2 2 0 0 1 4 0v4' }],
]

/**
 * A church.
 */
export const Church = createAnimatedIcon({ name: 'Church', iconNode, ...ownMotion })
