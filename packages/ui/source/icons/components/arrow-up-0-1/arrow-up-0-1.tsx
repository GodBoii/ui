import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/arrow-up-0-1/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M3 8l4-4 4 4M7 4v16' }],
  ['path', { d: 'M15 15.5l2.5-1.5v7' }],
  ['rect', { x: 15, y: 3, width: 4.5, height: 7, rx: 2.25 }],
]

/**
 * Sorts numbers from zero to one, up.
 */
export const ArrowUp01 = createAnimatedIcon({ name: 'ArrowUp01', iconNode, ...ownMotion })
