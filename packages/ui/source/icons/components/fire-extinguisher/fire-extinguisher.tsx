import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/fire-extinguisher/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M9 8a3 3 0 0 1 6 0v12a1 1 0 0 1-1 1h-4a1 1 0 0 1-1-1z' }],
  ['path', { d: 'M12 5V3h4' }],
  ['path', { d: 'M16 3l3 3' }],
  ['path', { d: 'M9 13h6' }],
]

/**
 * A fire extinguisher.
 */
export const FireExtinguisher = createAnimatedIcon({
  name: 'FireExtinguisher',
  iconNode,
  ...ownMotion,
})
