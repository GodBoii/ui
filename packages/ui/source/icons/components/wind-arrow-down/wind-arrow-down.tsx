import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/wind-arrow-down/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M3 8h10a2.5 2.5 0 1 0-2.5-2.5' }],
  ['path', { d: 'M3 12h9' }],
  ['path', { d: 'M18 8v12' }],
  ['path', { d: 'M15 17l3 3 3-3' }],
]

/**
 * Wind going down.
 */
export const WindArrowDown = createAnimatedIcon({ name: 'WindArrowDown', iconNode, ...ownMotion })
