import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/wind-arrow-up/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M3 8h10a2.5 2.5 0 1 0-2.5-2.5' }],
  ['path', { d: 'M3 12h9' }],
  ['path', { d: 'M18 20V8' }],
  ['path', { d: 'M15 11l3-3 3 3' }],
]

/**
 * Wind going up.
 */
export const WindArrowUp = createAnimatedIcon({ name: 'WindArrowUp', iconNode, ...ownMotion })
