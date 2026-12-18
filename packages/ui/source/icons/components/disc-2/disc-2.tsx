import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/disc-2/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['circle', { cx: 12, cy: 12, r: 9 }],
  ['circle', { cx: 12, cy: 12, r: 3 }],
  ['path', { d: 'M12 12h.01' }],
]

/**
 * A disc.
 */
export const Disc2 = createAnimatedIcon({ name: 'Disc2', iconNode, ...ownMotion })
