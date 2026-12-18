import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/torus/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['ellipse', { cx: 12, cy: 12, rx: 10, ry: 6 }],
  ['ellipse', { cx: 12, cy: 12, rx: 4, ry: 2 }],
]

/**
 * A torus.
 */
export const Torus = createAnimatedIcon({ name: 'Torus', iconNode, ...ownMotion })
