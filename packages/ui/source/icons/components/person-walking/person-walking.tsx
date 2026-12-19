import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/person-walking/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['circle', { cx: 13, cy: 4, r: 2 }],
  ['path', { d: 'M12 8l-1 6' }],
  ['path', { d: 'M8 12l2-4h3l2 3' }],
  ['path', { d: 'M11 14l2 3v4' }],
  ['path', { d: 'M11 14l-2 7' }],
]

/**
 * A person walking.
 */
export const PersonWalking = createAnimatedIcon({ name: 'PersonWalking', iconNode, ...ownMotion })
