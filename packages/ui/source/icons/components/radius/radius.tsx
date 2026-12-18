import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/radius/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['circle', { cx: 12, cy: 12, r: 9 }],
  ['path', { d: 'M12 12h9' }],
  ['path', { d: 'M12 12h.01' }],
]

/**
 * A radius.
 */
export const Radius = createAnimatedIcon({ name: 'Radius', iconNode, ...ownMotion })
