import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/bus-front/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['rect', { x: 4, y: 3, width: 16, height: 15, rx: 3 }],
  ['path', { d: 'M4 10h16' }],
  ['path', { d: 'M8 14h.01M16 14h.01' }],
  ['path', { d: 'M7 18v3M17 18v3' }],
  ['path', { d: 'M2 8v3M22 8v3' }],
]

/**
 * The front of a bus.
 */
export const BusFront = createAnimatedIcon({ name: 'BusFront', iconNode, ...ownMotion })
