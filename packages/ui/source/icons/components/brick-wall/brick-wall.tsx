import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/brick-wall/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['rect', { x: 3, y: 4, width: 18, height: 16, rx: 2 }],
  ['path', { d: 'M3 9.3h18' }],
  ['path', { d: 'M3 14.7h18' }],
  ['path', { d: 'M9 4v5.3M15 4v5.3' }],
  ['path', { d: 'M12 9.3v5.4' }],
  ['path', { d: 'M9 14.7V20M15 14.7V20' }],
]

/**
 * A brick wall.
 */
export const BrickWall = createAnimatedIcon({ name: 'BrickWall', iconNode, ...ownMotion })
