import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/hand-grab/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M8 11V8a1.5 1.5 0 0 1 3 0v3' }],
  ['path', { d: 'M11 10V7a1.5 1.5 0 0 1 3 0v3' }],
  ['path', { d: 'M14 10V8a1.5 1.5 0 0 1 3 0v2' }],
  [
    'path',
    {
      d: 'M17 11a1.5 1.5 0 0 1 3 0v3a7 7 0 0 1-7 7h-1a6 6 0 0 1-5-3l-2-3a1.5 1.5 0 0 1 2.5-1.5L8 15v-4',
    },
  ],
]

/**
 * A hand that grabs.
 */
export const HandGrab = createAnimatedIcon({ name: 'HandGrab', iconNode, ...ownMotion })
