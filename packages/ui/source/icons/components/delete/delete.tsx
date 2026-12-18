import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/delete/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M8 5h12a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H8l-6-7z' }],
  ['path', { d: 'M11 9l6 6M17 9l-6 6' }],
]

/**
 * Deletes backward.
 */
export const Delete = createAnimatedIcon({ name: 'Delete', iconNode, ...ownMotion })
