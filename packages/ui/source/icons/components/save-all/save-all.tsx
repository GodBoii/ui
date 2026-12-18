import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/save-all/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  [
    'path',
    {
      d: 'M8.2 6.6L17 6.6L21 10.6L21 19.4A1.6 1.6 0 0 1 19.4 21L8.2 21A1.6 1.6 0 0 1 6.6 19.4L6.6 8.2A1.6 1.6 0 0 1 8.2 6.6z',
    },
  ],
  ['path', { d: 'M9.8 6.6L9.8 10.6L16.2 10.6L16.2 6.6' }],
  ['path', { d: 'M9.8 21L9.8 15.4L17.8 15.4L17.8 21' }],
  ['path', { d: 'M3 8v11a2 2 0 0 0 2 2h11' }],
]

/**
 * Saves everything.
 */
export const SaveAll = createAnimatedIcon({ name: 'SaveAll', iconNode, ...ownMotion })
