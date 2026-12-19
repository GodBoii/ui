import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/ampersand/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M18 20L8.5 9.5a3 3 0 1 1 4.5-4 3 3 0 0 1-1.5 4L8 12a4 4 0 1 0 6 5l3-3' }],
]

/**
 * An ampersand.
 */
export const Ampersand = createAnimatedIcon({ name: 'Ampersand', iconNode, ...ownMotion })
