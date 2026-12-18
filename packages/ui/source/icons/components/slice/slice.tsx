import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/slice/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M3 21L15 9l3 3L6 21z' }],
  ['path', { d: 'M15 9l5-5a2 2 0 0 1 1 3z' }],
]

/**
 * A slice.
 */
export const Slice = createAnimatedIcon({ name: 'Slice', iconNode, ...ownMotion })
