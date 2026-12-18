import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/text-pen/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M3 6h18' }],
  ['path', { d: 'M3 12h10' }],
  ['path', { d: 'M3 18h6' }],
  ['path', { d: 'M14 20l.5-2.5 5-5a1.4 1.4 0 0 1 2 2l-5 5z' }],
]

/**
 * Writes text.
 */
export const TextPen = createAnimatedIcon({ name: 'TextPen', iconNode, ...ownMotion })
