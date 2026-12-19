import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/navigation-vertical/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M12 3l7 18-7-5-7 5z' }],
  ['path', { d: 'M12 3v13' }],
]

/**
 * Points straight ahead.
 */
export const NavigationVertical = createAnimatedIcon({
  name: 'NavigationVertical',
  iconNode,
  ...ownMotion,
})
