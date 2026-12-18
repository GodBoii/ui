import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/lens/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['ellipse', { cx: 12, cy: 12, rx: 5, ry: 9 }],
  ['path', { d: 'M12 3v18' }],
]

/**
 * A lens.
 */
export const Lens = createAnimatedIcon({ name: 'Lens', iconNode, ...ownMotion })
