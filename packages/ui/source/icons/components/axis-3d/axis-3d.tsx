import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/axis-3d/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M4 4v16h16' }],
  ['path', { d: 'M4 20l7-7' }],
  ['path', { d: 'M8 13h3v3' }],
]

/**
 * Three axes.
 */
export const Axis3d = createAnimatedIcon({ name: 'Axis3d', iconNode, ...ownMotion })
