import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/ampersands/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  [
    'path',
    { d: 'M11 20L5.5 13.5a2.5 2.5 0 1 1 3.5-3.5 2.5 2.5 0 0 1-1 3l-2.5 2a3 3 0 1 0 4.5 3l2-2' },
  ],
  [
    'path',
    { d: 'M21 20l-5.5-6.5a2.5 2.5 0 1 1 3.5-3.5 2.5 2.5 0 0 1-1 3l-2.5 2a3 3 0 1 0 4.5 3l1-1' },
  ],
]

/**
 * Two ampersands.
 */
export const Ampersands = createAnimatedIcon({ name: 'Ampersands', iconNode, ...ownMotion })
