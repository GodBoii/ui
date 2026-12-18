import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/utensils-crossed/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M4 4l16 16' }],
  ['path', { d: 'M20 4L9 15' }],
  ['path', { d: 'M4 20l5-5' }],
  ['path', { d: 'M17 3l-3 3 3 3 3-3' }],
]

/**
 * Crossed utensils.
 */
export const UtensilsCrossed = createAnimatedIcon({
  name: 'UtensilsCrossed',
  iconNode,
  ...ownMotion,
})
