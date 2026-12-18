import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/ice-cream-bowl/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M4 13h16a8 8 0 0 1-16 0z' }],
  ['circle', { cx: 9, cy: 9, r: 3 }],
  ['circle', { cx: 15, cy: 9, r: 3 }],
]

/**
 * Ice cream in a bowl.
 */
export const IceCreamBowl = createAnimatedIcon({ name: 'IceCreamBowl', iconNode, ...ownMotion })
