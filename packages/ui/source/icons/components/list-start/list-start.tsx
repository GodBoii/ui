import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/list-start/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M21 6L3 6' }],
  ['path', { d: 'M21 12L12 12' }],
  ['path', { d: 'M21 18L14 18' }],
  ['path', { d: 'M3 12L3 16A2 2 0 0 0 5 18L9 18' }],
  ['path', { d: 'M7 15L10 18L7 21' }],
]

/**
 * Moves to the start of a list.
 */
export const ListStart = createAnimatedIcon({ name: 'ListStart', iconNode, ...ownMotion })
