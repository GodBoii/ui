import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/road/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M4 21L8 3' }],
  ['path', { d: 'M20 21L16 3' }],
  ['path', { d: 'M12 5v2M12 11v2M12 17v2' }],
]

/**
 * A road.
 */
export const Road = createAnimatedIcon({ name: 'Road', iconNode, ...ownMotion })
