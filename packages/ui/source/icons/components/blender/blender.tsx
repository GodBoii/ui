import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/blender/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M6 3h12l-2 12H8z' }],
  ['path', { d: 'M12 18h.01' }],
  ['path', { d: 'M7 7h10' }],
  ['rect', { x: 7, y: 15, width: 10, height: 6, rx: 1 }],
]

/**
 * A blender.
 */
export const Blender = createAnimatedIcon({ name: 'Blender', iconNode, ...ownMotion })
