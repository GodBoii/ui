import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/separator-horizontal/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M3 12h18' }],
  ['path', { d: 'M8 7l4-4 4 4' }],
  ['path', { d: 'M8 17l4 4 4-4' }],
]

/**
 * A horizontal separator.
 */
export const SeparatorHorizontal = createAnimatedIcon({
  name: 'SeparatorHorizontal',
  iconNode,
  ...ownMotion,
})
