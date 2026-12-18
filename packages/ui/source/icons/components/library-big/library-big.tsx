import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/library-big/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['rect', { x: 3, y: 3, width: 6, height: 18, rx: 1 }],
  ['rect', { x: 11, y: 3, width: 4, height: 18, rx: 1 }],
  ['path', { d: 'M16 4l4 1-3 16-4-1' }],
]

/**
 * A big library.
 */
export const LibraryBig = createAnimatedIcon({ name: 'LibraryBig', iconNode, ...ownMotion })
