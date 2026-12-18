import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/shell/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M12 21L4 13a8 8 0 0 1 16 0z' }],
  ['path', { d: 'M12 21V9M12 21l-4-9M12 21l4-9' }],
]

/**
 * A shell.
 */
export const Shell = createAnimatedIcon({ name: 'Shell', iconNode, ...ownMotion })
