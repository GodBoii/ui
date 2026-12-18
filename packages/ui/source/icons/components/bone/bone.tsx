import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/bone/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  [
    'path',
    {
      d: 'M17 10l3-3a2.5 2.5 0 0 0-3-4 2.5 2.5 0 0 0-4 3L7 12a2.5 2.5 0 0 0-3 4 2.5 2.5 0 0 0 4 3l3-3',
    },
  ],
  ['path', { d: 'M11 16l6-6' }],
]

/**
 * A bone.
 */
export const Bone = createAnimatedIcon({ name: 'Bone', iconNode, ...ownMotion })
