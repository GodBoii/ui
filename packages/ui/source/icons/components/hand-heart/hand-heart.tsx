import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/hand-heart/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M3 15h4l4-1h3a1.5 1.5 0 0 1 0 3h-3' }],
  ['path', { d: 'M3 20h8l9-4.5a1.5 1.5 0 0 0-2-2l-3 2' }],
  [
    'path',
    {
      d: 'M15 11c-2-1.3-3.5-2.7-3.5-4.2a1.8 1.8 0 0 1 3.5-.5 1.8 1.8 0 0 1 3.5.5c0 1.5-1.5 2.9-3.5 4.2z',
    },
  ],
]

/**
 * A hand that gives with care.
 */
export const HandHeart = createAnimatedIcon({ name: 'HandHeart', iconNode, ...ownMotion })
