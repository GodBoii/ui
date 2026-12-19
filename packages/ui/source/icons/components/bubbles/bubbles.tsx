import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/bubbles/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['circle', { cx: 8, cy: 15, r: 5 }],
  ['circle', { cx: 17, cy: 7, r: 3 }],
  ['circle', { cx: 18, cy: 17, r: 2 }],
]

/**
 * Bubbles.
 */
export const Bubbles = createAnimatedIcon({ name: 'Bubbles', iconNode, ...ownMotion })
