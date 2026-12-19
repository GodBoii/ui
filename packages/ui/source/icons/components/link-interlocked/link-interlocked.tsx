import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/link-interlocked/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['circle', { cx: 9, cy: 12, r: 5 }],
  ['circle', { cx: 15, cy: 12, r: 5 }],
]

/**
 * Linked rings.
 */
export const LinkInterlocked = createAnimatedIcon({
  name: 'LinkInterlocked',
  iconNode,
  ...ownMotion,
})
