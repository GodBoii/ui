import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/heading-6/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M3 5v14' }],
  ['path', { d: 'M12 5v14' }],
  ['path', { d: 'M3 12h9' }],
  ['path', { d: 'M15 16c0-4 2-6 5-7' }],
  ['circle', { cx: 18, cy: 16, r: 3 }],
]

/**
 * A heading of level six.
 */
export const Heading6 = createAnimatedIcon({ name: 'Heading6', iconNode, ...ownMotion })
