import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/cloudy/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M7 20a4 4 0 0 1-.5-8 5 5 0 0 1 9.5-1 3.5 3.5 0 0 1 .5 9z' }],
  ['path', { d: 'M10 8a5 5 0 0 1 9 2 3.5 3.5 0 0 1 1.5 6' }],
]

/**
 * Clouds.
 */
export const Cloudy = createAnimatedIcon({ name: 'Cloudy', iconNode, ...ownMotion })
