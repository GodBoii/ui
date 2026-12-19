import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/line-height/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M11 6h10' }],
  ['path', { d: 'M11 12h10' }],
  ['path', { d: 'M11 18h10' }],
  ['path', { d: 'M5 4v16' }],
  ['path', { d: 'M3 6l2-2 2 2' }],
  ['path', { d: 'M3 18l2 2 2-2' }],
]

/**
 * The space between lines of text.
 */
export const LineHeight = createAnimatedIcon({ name: 'LineHeight', iconNode, ...ownMotion })
