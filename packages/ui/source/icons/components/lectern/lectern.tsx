import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/lectern/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M5 5h14l-2 5H7z' }],
  ['path', { d: 'M12 10v11' }],
  ['path', { d: 'M8 21h8' }],
  ['path', { d: 'M9 3h6' }],
]

/**
 * A lectern.
 */
export const Lectern = createAnimatedIcon({ name: 'Lectern', iconNode, ...ownMotion })
