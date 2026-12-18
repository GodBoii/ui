import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/toothbrush/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M4 20L16 8' }],
  ['path', { d: 'M14 4l6 6-2 2-6-6z' }],
  ['path', { d: 'M15 5l-1-2M17 7l1-2M19 9l2-1' }],
]

/**
 * A toothbrush.
 */
export const Toothbrush = createAnimatedIcon({ name: 'Toothbrush', iconNode, ...ownMotion })
