import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/phi/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M12 3v18' }],
  ['ellipse', { cx: 12, cy: 12, rx: 7, ry: 5 }],
]

/**
 * The letter phi.
 */
export const Phi = createAnimatedIcon({ name: 'Phi', iconNode, ...ownMotion })
