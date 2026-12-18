import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/toolbox/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M3 10l2-4h14l2 4v9a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1z' }],
  ['path', { d: 'M3 13h18' }],
  ['path', { d: 'M9 6V4h6v2' }],
  ['path', { d: 'M9 13v2M15 13v2' }],
]

/**
 * A toolbox.
 */
export const Toolbox = createAnimatedIcon({ name: 'Toolbox', iconNode, ...ownMotion })
