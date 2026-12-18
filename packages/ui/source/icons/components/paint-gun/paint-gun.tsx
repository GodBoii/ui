import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/paint-gun/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M4 6h12v5H4z' }],
  ['path', { d: 'M8 11l-1 10h4l1-10' }],
  ['path', { d: 'M16 8h3' }],
  ['path', { d: 'M21 6v4' }],
]

/**
 * A spray paint gun.
 */
export const PaintGun = createAnimatedIcon({ name: 'PaintGun', iconNode, ...ownMotion })
