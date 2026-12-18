import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/ligature/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M5 21V7a4 4 0 0 1 7-2.5' }],
  ['path', { d: 'M14 21V9' }],
  ['path', { d: 'M3 9h14' }],
  ['path', { d: 'M14 5h.01' }],
  ['path', { d: 'M3 21h4M12 21h4' }],
]

/**
 * A ligature.
 */
export const Ligature = createAnimatedIcon({ name: 'Ligature', iconNode, ...ownMotion })
