import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/cone/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M12 3L4 18' }],
  ['path', { d: 'M12 3l8 15' }],
  ['ellipse', { cx: 12, cy: 18, rx: 8, ry: 3 }],
]

/**
 * A cone.
 */
export const Cone = createAnimatedIcon({ name: 'Cone', iconNode, ...ownMotion })
