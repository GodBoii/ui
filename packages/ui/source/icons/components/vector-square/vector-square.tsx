import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/vector-square/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['rect', { x: 2, y: 2, width: 4, height: 4, rx: 1 }],
  ['rect', { x: 18, y: 2, width: 4, height: 4, rx: 1 }],
  ['rect', { x: 2, y: 18, width: 4, height: 4, rx: 1 }],
  ['rect', { x: 18, y: 18, width: 4, height: 4, rx: 1 }],
  ['path', { d: 'M6 4h12M6 20h12M4 6v12M20 6v12' }],
]

/**
 * A vector square.
 */
export const VectorSquare = createAnimatedIcon({ name: 'VectorSquare', iconNode, ...ownMotion })
