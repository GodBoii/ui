import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/ad/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['rect', { x: 2, y: 5, width: 20, height: 14, rx: 2 }],
  ['path', { d: 'M6 15l2.5-6 2.5 6M6.8 13h3.4' }],
  ['path', { d: 'M14 9v6h1.5a3 3 0 0 0 0-6z' }],
]

/**
 * An advertisement.
 */
export const Ad = createAnimatedIcon({ name: 'Ad', iconNode, ...ownMotion })
