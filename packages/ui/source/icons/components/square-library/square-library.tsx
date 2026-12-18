import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/square-library/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M7.2 7.2L7.2 16.8' }],
  ['path', { d: 'M10.2 9.6L10.2 16.8' }],
  ['path', { d: 'M12.6 7.2L12.6 16.8' }],
  ['path', { d: 'M14.4 7.8L16.8 16.8' }],
  ['rect', { x: 3, y: 3, width: 18, height: 18, rx: 2 }],
]

/**
 * A shelf of books in a square.
 */
export const SquareLibrary = createAnimatedIcon({ name: 'SquareLibrary', iconNode, ...ownMotion })
