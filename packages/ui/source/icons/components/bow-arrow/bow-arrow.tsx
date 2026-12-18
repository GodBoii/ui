import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/bow-arrow/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M5 3a16 16 0 0 1 16 16' }],
  ['path', { d: 'M3 21L19 5' }],
  ['path', { d: 'M15 5h4v4' }],
  ['path', { d: 'M3 21l2-6M3 21l6-2' }],
]

/**
 * A bow and arrow.
 */
export const BowArrow = createAnimatedIcon({ name: 'BowArrow', iconNode, ...ownMotion })
