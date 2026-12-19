import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/navigation-vertical-off/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M12 3l7 18-7-5-7 5z' }],
  ['path', { d: 'M12 3v13' }],
  ['path', { d: 'M2 2l20 20' }],
]

/**
 * Navigation turned off.
 */
export const NavigationVerticalOff = createAnimatedIcon({
  name: 'NavigationVerticalOff',
  iconNode,
  ...ownMotion,
})
