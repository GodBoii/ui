import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/hand-platter/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M3 17h4l4-1h3a1.5 1.5 0 0 1 0 3h-3' }],
  ['path', { d: 'M3 21h8l9-3.5a1.5 1.5 0 0 0-2-2l-3 2' }],
  ['path', { d: 'M5 11a7 7 0 0 1 14 0z' }],
  ['path', { d: 'M12 4v.01' }],
]

/**
 * A hand that serves a dish.
 */
export const HandPlatter = createAnimatedIcon({ name: 'HandPlatter', iconNode, ...ownMotion })
