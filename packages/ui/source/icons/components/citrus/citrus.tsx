import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/citrus/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M3 15a9 9 0 0 0 18 0z' }],
  ['path', { d: 'M6 15a6 6 0 0 0 12 0' }],
  ['path', { d: 'M12 15v6M12 15l4.5 4M12 15l-4.5 4' }],
]

/**
 * A slice of citrus.
 */
export const Citrus = createAnimatedIcon({ name: 'Citrus', iconNode, ...ownMotion })
