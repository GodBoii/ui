import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/diff-symbol/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M12 3v14' }],
  ['path', { d: 'M5 10h14' }],
  ['path', { d: 'M5 21h14' }],
]

/**
 * Added and removed lines.
 */
export const DiffSymbol = createAnimatedIcon({ name: 'DiffSymbol', iconNode, ...ownMotion })
