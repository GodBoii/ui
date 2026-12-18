import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/person-swimming/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['circle', { cx: 17, cy: 7, r: 2 }],
  ['path', { d: 'M4 13l4-4 4 2 3 2' }],
  [
    'path',
    { d: 'M2 17c1.7 0 1.7 1 3.3 1s1.7-1 3.4-1 1.6 1 3.3 1 1.7-1 3.3-1 1.7 1 3.4 1 1.6-1 3.3-1' },
  ],
  [
    'path',
    { d: 'M2 21c1.7 0 1.7 1 3.3 1s1.7-1 3.4-1 1.6 1 3.3 1 1.7-1 3.3-1 1.7 1 3.4 1 1.6-1 3.3-1' },
  ],
]

/**
 * A person swimming.
 */
export const PersonSwimming = createAnimatedIcon({ name: 'PersonSwimming', iconNode, ...ownMotion })
