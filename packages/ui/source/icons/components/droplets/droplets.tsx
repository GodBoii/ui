import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/droplets/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M8 5c3 4 4 6 4 8a4 4 0 0 1-8 0c0-2 1-4 4-8z' }],
  ['path', { d: 'M17 9c2 3 3 4 3 6a3 3 0 0 1-6 0c0-1 1-3 3-6z' }],
]

/**
 * Drops of water.
 */
export const Droplets = createAnimatedIcon({ name: 'Droplets', iconNode, ...ownMotion })
