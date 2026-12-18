import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/persons-holding-hands/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['circle', { cx: 7, cy: 4, r: 2 }],
  ['circle', { cx: 17, cy: 4, r: 2 }],
  ['path', { d: 'M7 8v6M17 8v6' }],
  ['path', { d: 'M7 10h10' }],
  ['path', { d: 'M5 21l2-7 2 7M15 21l2-7 2 7' }],
]

/**
 * Two people holding hands.
 */
export const PersonsHoldingHands = createAnimatedIcon({
  name: 'PersonsHoldingHands',
  iconNode,
  ...ownMotion,
})
