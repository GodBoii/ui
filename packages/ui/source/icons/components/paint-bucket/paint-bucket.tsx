import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/paint-bucket/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M5 10l7-7 8 8-7 7z' }],
  ['path', { d: 'M5 10h15' }],
  ['path', { d: 'M3 7l4 4' }],
  ['path', { d: 'M20 16c1 2 2 3 2 4a2 2 0 0 1-4 0c0-1 1-2 2-4z' }],
]

/**
 * A paint bucket.
 */
export const PaintBucket = createAnimatedIcon({ name: 'PaintBucket', iconNode, ...ownMotion })
