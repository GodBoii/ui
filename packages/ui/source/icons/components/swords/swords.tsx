import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/swords/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M3 3l12 12M21 3L9 15' }],
  ['path', { d: 'M3 3h4l9 9M21 3h-4l-9 9' }],
  ['path', { d: 'M13 18l5-5M6 13l5 5' }],
  ['path', { d: 'M17 17l3 3M7 17l-3 3' }],
]

/**
 * Crossed swords.
 */
export const Swords = createAnimatedIcon({ name: 'Swords', iconNode, ...ownMotion })
