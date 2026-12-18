import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/text-align-justify-center/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M3 6h18' }],
  ['path', { d: 'M3 12h18' }],
  ['path', { d: 'M7 18h10' }],
]

/**
 * Justified text that ends centered.
 */
export const TextAlignJustifyCenter = createAnimatedIcon({
  name: 'TextAlignJustifyCenter',
  iconNode,
  ...ownMotion,
})
