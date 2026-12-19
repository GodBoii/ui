import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/toy-brick/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['rect', { x: 3, y: 9, width: 18, height: 11, rx: 2 }],
  ['path', { d: 'M6 9V6h4v3' }],
  ['path', { d: 'M14 9V6h4v3' }],
]

/**
 * A toy brick.
 */
export const ToyBrick = createAnimatedIcon({ name: 'ToyBrick', iconNode, ...ownMotion })
