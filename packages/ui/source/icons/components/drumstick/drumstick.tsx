import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/drumstick/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  [
    'path',
    {
      d: 'M15 4a5 5 0 0 1 4 9c-2 2-5 2-7 1l-5 5a1.5 1.5 0 1 1-2-2l5-5c-1-2-1-5 1-7a5 5 0 0 1 4-1z',
    },
  ],
]

/**
 * A drumstick.
 */
export const Drumstick = createAnimatedIcon({ name: 'Drumstick', iconNode, ...ownMotion })
