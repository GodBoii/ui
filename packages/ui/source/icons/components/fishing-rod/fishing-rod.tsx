import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/fishing-rod/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M3 21L19 3' }],
  ['path', { d: 'M19 3v10' }],
  ['path', { d: 'M6 18l2 2' }],
  ['circle', { cx: 19, cy: 15, r: 2 }],
]

/**
 * A fishing rod.
 */
export const FishingRod = createAnimatedIcon({ name: 'FishingRod', iconNode, ...ownMotion })
