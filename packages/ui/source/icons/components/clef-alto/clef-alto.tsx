import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/clef-alto/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M5 4v16M8 4v16' }],
  ['path', { d: 'M11 12l3-2c4-1 6-1 6-4s-4-3-6-1' }],
  ['path', { d: 'M11 12l3 2c4 1 6 1 6 4s-4 3-6 1' }],
]

/**
 * An alto clef.
 */
export const ClefAlto = createAnimatedIcon({ name: 'ClefAlto', iconNode, ...ownMotion })
