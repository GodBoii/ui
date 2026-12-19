import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/text-align-justify-start/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M3 6h18' }],
  ['path', { d: 'M3 12h18' }],
  ['path', { d: 'M3 18h10' }],
]

/**
 * Justified text that ends at the start.
 */
export const TextAlignJustifyStart = createAnimatedIcon({
  name: 'TextAlignJustifyStart',
  iconNode,
  ...ownMotion,
})
