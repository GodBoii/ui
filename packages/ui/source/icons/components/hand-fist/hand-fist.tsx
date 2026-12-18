import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/hand-fist/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M7 9a2 2 0 0 1 4 0v2' }],
  ['path', { d: 'M11 8a2 2 0 0 1 4 0v3' }],
  [
    'path',
    {
      d: 'M15 9a2 2 0 0 1 4 0v4a8 8 0 0 1-8 8h-1a5 5 0 0 1-5-5v-3a2 2 0 0 1 2-2h4a2 2 0 0 1 0 4H9',
    },
  ],
]

/**
 * A closed fist.
 */
export const HandFist = createAnimatedIcon({ name: 'HandFist', iconNode, ...ownMotion })
