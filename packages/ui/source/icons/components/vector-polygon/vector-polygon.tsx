import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/vector-polygon/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['rect', { x: 10, y: 2, width: 4, height: 4, rx: 1 }],
  ['rect', { x: 2, y: 10, width: 4, height: 4, rx: 1 }],
  ['rect', { x: 18, y: 10, width: 4, height: 4, rx: 1 }],
  ['rect', { x: 10, y: 18, width: 4, height: 4, rx: 1 }],
  ['path', { d: 'M10 5L5 10M14 5l5 5M5 14l5 5M19 14l-5 5' }],
]

/**
 * A vector polygon.
 */
export const VectorPolygon = createAnimatedIcon({ name: 'VectorPolygon', iconNode, ...ownMotion })
