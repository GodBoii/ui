import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/cable/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['rect', { x: 3, y: 3, width: 5, height: 6, rx: 1 }],
  ['rect', { x: 16, y: 15, width: 5, height: 6, rx: 1 }],
  ['path', { d: 'M4 3V1M7 3V1' }],
  ['path', { d: 'M5.5 9v6a3 3 0 0 0 6 0v-6a3 3 0 0 1 6 0v6' }],
]

/**
 * A cable with plugs.
 */
export const Cable = createAnimatedIcon({ name: 'Cable', iconNode, ...ownMotion })
