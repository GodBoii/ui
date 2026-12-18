import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/dam/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M3 4h6l4 17H3z' }],
  ['path', { d: 'M13 10h8' }],
  ['path', { d: 'M15 14h6' }],
  ['path', { d: 'M17 18h4' }],
]

/**
 * A dam.
 */
export const Dam = createAnimatedIcon({ name: 'Dam', iconNode, ...ownMotion })
