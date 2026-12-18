import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/square-bookmark/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M9 3v8l3-2 3 2V3' }],
  ['rect', { x: 3, y: 3, width: 18, height: 18, rx: 2 }],
]

/**
 * A box with a bookmark ribbon.
 */
export const SquareBookmark = createAnimatedIcon({ name: 'SquareBookmark', iconNode, ...ownMotion })
