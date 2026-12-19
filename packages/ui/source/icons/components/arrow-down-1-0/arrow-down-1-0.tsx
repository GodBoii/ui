import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/arrow-down-1-0/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M3 16l4 4 4-4M7 20V4' }],
  ['path', { d: 'M15 4.5l2.5-1.5v7' }],
  ['rect', { x: 15, y: 14, width: 4.5, height: 7, rx: 2.25 }],
]

/**
 * Sorts numbers from one to zero, down.
 */
export const ArrowDown10 = createAnimatedIcon({ name: 'ArrowDown10', iconNode, ...ownMotion })
