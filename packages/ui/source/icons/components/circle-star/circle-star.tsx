import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/circle-star/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['circle', { cx: 12, cy: 12, r: 9 }],
  [
    'path',
    {
      d: 'M12 6.6L13.68 10.02L17.4 10.56L14.7 13.2L15.36 16.92L12 15.18L8.64 16.92L9.3 13.2L6.6 10.56L10.32 10.02z',
    },
  ],
]

/**
 * A star in a circle.
 */
export const CircleStar = createAnimatedIcon({ name: 'CircleStar', iconNode, ...ownMotion })
