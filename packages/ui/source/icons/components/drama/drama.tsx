import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/drama/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M3 4h10v6a5 5 0 0 1-10 0z' }],
  ['path', { d: 'M6 7h.01M10 7h.01' }],
  ['path', { d: 'M6 11a2 2 0 0 0 4 0' }],
  ['path', { d: 'M14 8h7v6a5 5 0 0 1-9 3' }],
  ['path', { d: 'M16 13a2 2 0 0 1 3 0' }],
]

/**
 * Theater masks.
 */
export const Drama = createAnimatedIcon({ name: 'Drama', iconNode, ...ownMotion })
