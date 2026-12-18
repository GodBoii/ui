import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/handshake/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M11 17l2 2a1 1 0 0 0 1.5-1.5' }],
  ['path', { d: 'M14 16l2 2a1 1 0 0 0 1.5-1.5L14 13' }],
  ['path', { d: 'M2 11l4-4h3l4 3a1.5 1.5 0 0 1-2 2l-2-1-5 5' }],
  ['path', { d: 'M22 11l-4-4h-4' }],
  ['path', { d: 'M18 7l2 7-3 3' }],
]

/**
 * A handshake.
 */
export const Handshake = createAnimatedIcon({ name: 'Handshake', iconNode, ...ownMotion })
