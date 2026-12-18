import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/football/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M4 20C3 13 9 4 20 4c1 7-5 16-16 16z' }],
  ['path', { d: 'M9 15l6-6' }],
  ['path', { d: 'M11 10l1 1M13 12l1 1' }],
]

/**
 * A football.
 */
export const Football = createAnimatedIcon({ name: 'Football', iconNode, ...ownMotion })
