import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/popsicle/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M7 13V7a5 5 0 0 1 10 0v6a1 1 0 0 1-1 1H8a1 1 0 0 1-1-1z' }],
  ['path', { d: 'M12 14v7' }],
]

/**
 * A popsicle.
 */
export const Popsicle = createAnimatedIcon({ name: 'Popsicle', iconNode, ...ownMotion })
