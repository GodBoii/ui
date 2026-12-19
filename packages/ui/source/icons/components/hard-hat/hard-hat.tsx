import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/hard-hat/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M2 17h20v2H2z' }],
  ['path', { d: 'M4 17a8 8 0 0 1 16 0' }],
  ['path', { d: 'M10 9V5h4v4' }],
]

/**
 * A hard hat.
 */
export const HardHat = createAnimatedIcon({ name: 'HardHat', iconNode, ...ownMotion })
