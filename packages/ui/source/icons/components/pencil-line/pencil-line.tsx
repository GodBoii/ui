import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/pencil-line/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M4 18l1-4.5L15.5 3a2.1 2.1 0 0 1 3 0l.5.5a2.1 2.1 0 0 1 0 3L8.5 17z' }],
  ['path', { d: 'M13.5 5l3.5 3.5' }],
  ['path', { d: 'M12 21h9' }],
]

/**
 * A pencil with a line.
 */
export const PencilLine = createAnimatedIcon({ name: 'PencilLine', iconNode, ...ownMotion })
