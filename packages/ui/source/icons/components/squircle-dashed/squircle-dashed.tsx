import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/squircle-dashed/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M3 12c0-3 0-5 1-6.5' }],
  ['path', { d: 'M7.5 3.5c1.5-.5 3-.5 4.5-.5' }],
  ['path', { d: 'M16 3.4c2.5.5 4 2 4.6 4.6' }],
  ['path', { d: 'M21 12c0 3 0 5-1 6.5' }],
  ['path', { d: 'M16.5 20.5c-1.5.5-3 .5-4.5.5' }],
  ['path', { d: 'M8 20.6C5.5 20 4 18.5 3.4 16' }],
]

/**
 * A dashed squircle.
 */
export const SquircleDashed = createAnimatedIcon({ name: 'SquircleDashed', iconNode, ...ownMotion })
