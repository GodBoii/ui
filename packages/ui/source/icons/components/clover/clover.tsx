import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/clover/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['circle', { cx: 12, cy: 7, r: 3 }],
  ['circle', { cx: 7.5, cy: 12, r: 3 }],
  ['circle', { cx: 16.5, cy: 12, r: 3 }],
  ['path', { d: 'M12 12c0 4 1 7 3 9' }],
]

/**
 * A clover.
 */
export const Clover = createAnimatedIcon({ name: 'Clover', iconNode, ...ownMotion })
