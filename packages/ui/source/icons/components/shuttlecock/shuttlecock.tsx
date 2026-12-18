import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/shuttlecock/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M8 15L3 5h18l-5 10' }],
  ['path', { d: 'M9 5l1 10M15 5l-1 10' }],
  ['circle', { cx: 12, cy: 18, r: 3 }],
]

/**
 * A shuttlecock.
 */
export const Shuttlecock = createAnimatedIcon({ name: 'Shuttlecock', iconNode, ...ownMotion })
