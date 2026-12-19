import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/lamp-desk/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M5 21h10' }],
  ['path', { d: 'M8 21l3-9-4-4' }],
  ['path', { d: 'M7 8l5-5 5 5-3 3z' }],
  ['path', { d: 'M17 11l1 2' }],
]

/**
 * A desk lamp.
 */
export const LampDesk = createAnimatedIcon({ name: 'LampDesk', iconNode, ...ownMotion })
