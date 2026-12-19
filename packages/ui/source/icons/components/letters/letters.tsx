import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/letters/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M2 18l4-12 4 12M3.3 14h5.4' }],
  ['path', { d: 'M13 6h3.5a3 3 0 0 1 0 6H13zM13 12h4a3 3 0 0 1 0 6h-4z' }],
  ['path', { d: 'M22 7.5a4 4 0 1 0 0 9' }],
]

/**
 * Letters.
 */
export const Letters = createAnimatedIcon({ name: 'Letters', iconNode, ...ownMotion })
