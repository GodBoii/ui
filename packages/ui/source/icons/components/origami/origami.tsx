import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/origami/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M3 15l6-6 3 3 9-9-3 12-6 3-3-3z' }],
  ['path', { d: 'M12 12l-3 9' }],
]

/**
 * An origami bird.
 */
export const Origami = createAnimatedIcon({ name: 'Origami', iconNode, ...ownMotion })
