import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/type/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M4 7V4h16v3' }],
  ['path', { d: 'M9 20h6' }],
  ['path', { d: 'M12 4v16' }],
]

/**
 * Text type.
 */
export const Type = createAnimatedIcon({ name: 'Type', iconNode, ...ownMotion })
