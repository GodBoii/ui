import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/squares-intersect/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['rect', { x: 3, y: 3, width: 12, height: 12, rx: 1 }],
  ['rect', { x: 9, y: 9, width: 12, height: 12, rx: 1 }],
  ['path', { d: 'M10 10h4v4h-4z' }],
]

/**
 * Keeps the overlap of shapes.
 */
export const SquaresIntersect = createAnimatedIcon({
  name: 'SquaresIntersect',
  iconNode,
  ...ownMotion,
})
