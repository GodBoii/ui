import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/brush-cleaning/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M10 4h4v7' }],
  ['path', { d: 'M5 11h14v3H5z' }],
  ['path', { d: 'M6 14l-1 7M10 14v7M14 14v7M18 14l1 7' }],
]

/**
 * A cleaning brush.
 */
export const BrushCleaning = createAnimatedIcon({ name: 'BrushCleaning', iconNode, ...ownMotion })
