import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/hiking-stick/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M10 3h3v3' }],
  ['path', { d: 'M11.5 6l-2 15' }],
  ['path', { d: 'M8 10h4' }],
]

/**
 * A hiking stick.
 */
export const HikingStick = createAnimatedIcon({ name: 'HikingStick', iconNode, ...ownMotion })
