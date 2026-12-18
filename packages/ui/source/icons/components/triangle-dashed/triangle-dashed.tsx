import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/triangle-dashed/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M10.5 4.5l-1.5 2.5' }],
  ['path', { d: 'M7 10l-1.5 2.5' }],
  ['path', { d: 'M3.8 15.5 2.5 18a2 2 0 0 0 1.8 3h1.7' }],
  ['path', { d: 'M10 21h4' }],
  ['path', { d: 'M18 21h1.7a2 2 0 0 0 1.8-3l-1.3-2.5' }],
  ['path', { d: 'M18.5 12.5 17 10' }],
  ['path', { d: 'M15 7l-1.5-2.5a2 2 0 0 0-3 0' }],
]

/**
 * A dashed triangle.
 */
export const TriangleDashed = createAnimatedIcon({ name: 'TriangleDashed', iconNode, ...ownMotion })
