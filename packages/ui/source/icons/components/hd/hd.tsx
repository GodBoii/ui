import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/hd/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['rect', { x: 2, y: 5, width: 20, height: 14, rx: 2 }],
  ['path', { d: 'M6 9v6M10 9v6M6 12h4' }],
  ['path', { d: 'M14 9v6h1.5a3 3 0 0 0 0-6z' }],
]

/**
 * High definition.
 */
export const Hd = createAnimatedIcon({ name: 'Hd', iconNode, ...ownMotion })
