import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/pocket-knife/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['rect', { x: 2, y: 12, width: 15, height: 6, rx: 3 }],
  ['path', { d: 'M5 15h.01' }],
  ['path', { d: 'M10 12l9-8 2 1-6 7' }],
]

/**
 * A pocket knife.
 */
export const PocketKnife = createAnimatedIcon({ name: 'PocketKnife', iconNode, ...ownMotion })
