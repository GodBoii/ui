import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/section/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M15 5a3 3 0 0 0-6 1c0 3 6 3 6 6a3 3 0 0 1-3 3' }],
  ['path', { d: 'M9 19a3 3 0 0 0 6-1c0-3-6-3-6-6a3 3 0 0 1 3-3' }],
]

/**
 * A section sign.
 */
export const Section = createAnimatedIcon({ name: 'Section', iconNode, ...ownMotion })
