import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/playing-cards-fan/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['rect', { x: 9, y: 3, width: 9, height: 14, rx: 2 }],
  ['path', { d: 'M7 5L3 8l3 11 3-1' }],
  ['path', { d: 'M20 7l2 2-3 11-4-1' }],
]

/**
 * A fan of cards.
 */
export const PlayingCardsFan = createAnimatedIcon({
  name: 'PlayingCardsFan',
  iconNode,
  ...ownMotion,
})
