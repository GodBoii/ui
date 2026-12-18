import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/tube-lotion/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M8 3h8v3H8z' }],
  ['path', { d: 'M8 6l-1 13a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2L16 6' }],
  ['path', { d: 'M10 11h4' }],
]

/**
 * A tube of lotion.
 */
export const TubeLotion = createAnimatedIcon({ name: 'TubeLotion', iconNode, ...ownMotion })
