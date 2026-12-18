import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/square-sparkles/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  [
    'path',
    { d: 'M12 6.6L13.08 9.72L16.2 10.8L13.08 11.88L12 15L10.92 11.88L7.8 10.8L10.92 9.72z' },
  ],
  ['path', { d: 'M16.2 14.4L16.2 16.8' }],
  ['path', { d: 'M15 15.6L17.4 15.6' }],
  ['rect', { x: 3, y: 3, width: 18, height: 18, rx: 2 }],
]

/**
 * Something new or generated, in a square.
 */
export const SquareSparkles = createAnimatedIcon({ name: 'SquareSparkles', iconNode, ...ownMotion })
