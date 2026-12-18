import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/venetian-mask/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  [
    'path',
    { d: 'M2 10c2-2 6-2 10 1 4-3 8-3 10-1 0 5-3 8-6 8-2 0-3-2-4-3-1 1-2 3-4 3-3 0-6-3-6-8z' },
  ],
  ['path', { d: 'M7 11h2M15 11h2' }],
]

/**
 * A Venetian mask.
 */
export const VenetianMask = createAnimatedIcon({ name: 'VenetianMask', iconNode, ...ownMotion })
