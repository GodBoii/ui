import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/bacon/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M3 7c3-2 5 2 8 0s5 2 8 0l2 3c-3 2-5-2-8 0s-5-2-8 0z' }],
  ['path', { d: 'M3 15c3-2 5 2 8 0s5 2 8 0l2 3c-3 2-5-2-8 0s-5-2-8 0z' }],
]

/**
 * Strips of bacon.
 */
export const Bacon = createAnimatedIcon({ name: 'Bacon', iconNode, ...ownMotion })
