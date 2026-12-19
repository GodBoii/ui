import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/lamp-wall-down/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M4 4v8' }],
  ['path', { d: 'M4 8h6l3 2' }],
  ['path', { d: 'M9 10h8l2 5H7z' }],
]

/**
 * A wall lamp that shines down.
 */
export const LampWallDown = createAnimatedIcon({ name: 'LampWallDown', iconNode, ...ownMotion })
