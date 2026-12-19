import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/hand-metal/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M7 12V4a1.5 1.5 0 0 1 3 0v7' }],
  ['path', { d: 'M10 11h3V9a1.5 1.5 0 0 1 3 0v2' }],
  [
    'path',
    {
      d: 'M16 11V4a1.5 1.5 0 0 1 3 0v10a7 7 0 0 1-7 7h-1a6 6 0 0 1-5-3l-2-3a1.5 1.5 0 0 1 2.5-1.5L7 15',
    },
  ],
]

/**
 * A rock hand sign.
 */
export const HandMetal = createAnimatedIcon({ name: 'HandMetal', iconNode, ...ownMotion })
