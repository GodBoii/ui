import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/diameter/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['circle', { cx: 12, cy: 12, r: 9 }],
  ['path', { d: 'M5.6 18.4L18.4 5.6' }],
  ['path', { d: 'M14 5.6h4.4V10' }],
  ['path', { d: 'M10 18.4H5.6V14' }],
]

/**
 * A diameter.
 */
export const Diameter = createAnimatedIcon({ name: 'Diameter', iconNode, ...ownMotion })
