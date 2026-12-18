import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/hand-helping/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M3 14h4l4-1h3a1.5 1.5 0 0 1 0 3h-3' }],
  ['path', { d: 'M3 19h8l9-4.5a1.5 1.5 0 0 0-2-2l-3 2' }],
  ['path', { d: 'M14 9V4a1.5 1.5 0 0 1 3 0v5' }],
  ['path', { d: 'M17 8a1.5 1.5 0 0 1 3 0v1.5' }],
]

/**
 * A hand that helps.
 */
export const HandHelping = createAnimatedIcon({ name: 'HandHelping', iconNode, ...ownMotion })
