import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/mirror-rectangular/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['rect', { x: 5, y: 2, width: 14, height: 20, rx: 2 }],
  ['path', { d: 'M9 7l-2 2M14 6l-5 5' }],
]

/**
 * A rectangular mirror.
 */
export const MirrorRectangular = createAnimatedIcon({
  name: 'MirrorRectangular',
  iconNode,
  ...ownMotion,
})
