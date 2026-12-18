import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/circle-slash/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['circle', { cx: 12, cy: 12, r: 9 }],
  ['path', { d: 'M9 15l6-6' }],
]

/**
 * A slash in a circle.
 */
export const CircleSlash = createAnimatedIcon({ name: 'CircleSlash', iconNode, ...ownMotion })
