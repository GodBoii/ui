import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/lamp-wall-up/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M4 12v8' }],
  ['path', { d: 'M4 16h6l3-2' }],
  ['path', { d: 'M7 9h12l-2 5H9z' }],
]

/**
 * A wall lamp that shines up.
 */
export const LampWallUp = createAnimatedIcon({ name: 'LampWallUp', iconNode, ...ownMotion })
