import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/scooter/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['circle', { cx: 5, cy: 18, r: 2 }],
  ['circle', { cx: 19, cy: 18, r: 2 }],
  ['path', { d: 'M7 18h10' }],
  ['path', { d: 'M17 18L14 4h-3' }],
]

/**
 * A kick scooter.
 */
export const Scooter = createAnimatedIcon({ name: 'Scooter', iconNode, ...ownMotion })
