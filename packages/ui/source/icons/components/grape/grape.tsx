import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/grape/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['circle', { cx: 9, cy: 10, r: 2.5 }],
  ['circle', { cx: 15, cy: 10, r: 2.5 }],
  ['circle', { cx: 12, cy: 14.5, r: 2.5 }],
  ['circle', { cx: 12, cy: 19.5, r: 2 }],
  ['path', { d: 'M12 7V3' }],
  ['path', { d: 'M12 5l3-2' }],
]

/**
 * Grapes.
 */
export const Grape = createAnimatedIcon({ name: 'Grape', iconNode, ...ownMotion })
