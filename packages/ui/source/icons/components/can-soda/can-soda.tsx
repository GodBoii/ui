import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/can-soda/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M8 3h8' }],
  ['path', { d: 'M7 5c0-1 1-2 2-2h6c1 0 2 1 2 2v15a1 1 0 0 1-1 1H8a1 1 0 0 1-1-1z' }],
  ['path', { d: 'M7 9h10' }],
  ['path', { d: 'M7 17h10' }],
]

/**
 * A soda can.
 */
export const CanSoda = createAnimatedIcon({ name: 'CanSoda', iconNode, ...ownMotion })
