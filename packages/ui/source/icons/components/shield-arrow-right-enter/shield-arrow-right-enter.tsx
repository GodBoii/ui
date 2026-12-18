import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/shield-arrow-right-enter/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M4 9V6l8-3 8 3v6c0 4.5-3.4 7.8-8 9-3.5-.9-6.3-3-7.5-6' }],
  ['path', { d: 'M2 12h9' }],
  ['path', { d: 'M8 9l3 3-3 3' }],
]

/**
 * Enters a protected area.
 */
export const ShieldArrowRightEnter = createAnimatedIcon({
  name: 'ShieldArrowRightEnter',
  iconNode,
  ...ownMotion,
})
