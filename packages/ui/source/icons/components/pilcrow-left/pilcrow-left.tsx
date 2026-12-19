import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/pilcrow-left/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M10 3v11' }],
  ['path', { d: 'M14 3v11' }],
  ['path', { d: 'M18 3H9a4 4 0 0 0 0 8h1' }],
  ['path', { d: 'M21 18H4' }],
  ['path', { d: 'M7 15l-3 3 3 3' }],
]

/**
 * A paragraph that reads to the left.
 */
export const PilcrowLeft = createAnimatedIcon({ name: 'PilcrowLeft', iconNode, ...ownMotion })
