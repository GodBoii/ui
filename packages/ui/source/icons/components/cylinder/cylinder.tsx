import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/cylinder/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['ellipse', { cx: 12, cy: 5, rx: 8, ry: 3 }],
  ['path', { d: 'M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5' }],
]

/**
 * A cylinder.
 */
export const Cylinder = createAnimatedIcon({ name: 'Cylinder', iconNode, ...ownMotion })
