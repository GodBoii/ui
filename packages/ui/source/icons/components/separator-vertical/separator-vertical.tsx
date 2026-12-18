import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/separator-vertical/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M12 3v18' }],
  ['path', { d: 'M7 8l-4 4 4 4' }],
  ['path', { d: 'M17 8l4 4-4 4' }],
]

/**
 * A vertical separator.
 */
export const SeparatorVertical = createAnimatedIcon({
  name: 'SeparatorVertical',
  iconNode,
  ...ownMotion,
})
