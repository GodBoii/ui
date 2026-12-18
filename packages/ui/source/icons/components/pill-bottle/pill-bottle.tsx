import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/pill-bottle/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['rect', { x: 5, y: 3, width: 14, height: 5, rx: 1 }],
  ['path', { d: 'M6 8v12a1 1 0 0 0 1 1h10a1 1 0 0 0 1-1V8' }],
  ['path', { d: 'M10 14h4M12 12v4' }],
]

/**
 * A bottle of pills.
 */
export const PillBottle = createAnimatedIcon({ name: 'PillBottle', iconNode, ...ownMotion })
