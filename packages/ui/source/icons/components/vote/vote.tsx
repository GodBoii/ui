import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/vote/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['rect', { x: 3, y: 12, width: 18, height: 9, rx: 2 }],
  ['path', { d: 'M3 16h18' }],
  ['path', { d: 'M8 12V4h8v8' }],
  ['path', { d: 'M10 8l1.5 1.5 3-3' }],
]

/**
 * A ballot box.
 */
export const Vote = createAnimatedIcon({ name: 'Vote', iconNode, ...ownMotion })
