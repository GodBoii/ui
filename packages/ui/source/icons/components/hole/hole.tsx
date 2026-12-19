import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/hole/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['ellipse', { cx: 12, cy: 12, rx: 9, ry: 5 }],
  ['path', { d: 'M3 12c0 2 4 4 9 4s9-2 9-4' }],
]

/**
 * A hole.
 */
export const Hole = createAnimatedIcon({ name: 'Hole', iconNode, ...ownMotion })
