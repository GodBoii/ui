import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/boxing-glove/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M7 14V8a5 5 0 0 1 10 0v4a4 4 0 0 1-4 4H9' }],
  ['path', { d: 'M7 14a2 2 0 0 1 2-2h3' }],
  ['rect', { x: 7, y: 16, width: 9, height: 5, rx: 1 }],
]

/**
 * A boxing glove.
 */
export const BoxingGlove = createAnimatedIcon({ name: 'BoxingGlove', iconNode, ...ownMotion })
