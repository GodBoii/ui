import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/wardrobe/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['rect', { x: 4, y: 2, width: 16, height: 18, rx: 2 }],
  ['path', { d: 'M12 2v18' }],
  ['path', { d: 'M10 10v2M14 10v2' }],
  ['path', { d: 'M6 20v2M18 20v2' }],
]

/**
 * A wardrobe.
 */
export const Wardrobe = createAnimatedIcon({ name: 'Wardrobe', iconNode, ...ownMotion })
