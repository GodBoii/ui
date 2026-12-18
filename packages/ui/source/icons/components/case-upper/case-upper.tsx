import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/case-upper/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M2 19l4.5-12 4.5 12M3.7 15h5.6' }],
  ['path', { d: 'M14 7h4a3 3 0 0 1 0 6h-4zM14 13h4.5a3 3 0 0 1 0 6H14z' }],
]

/**
 * Uppercase text.
 */
export const CaseUpper = createAnimatedIcon({ name: 'CaseUpper', iconNode, ...ownMotion })
