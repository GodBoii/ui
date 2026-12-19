import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/can/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['ellipse', { cx: 12, cy: 5, rx: 7, ry: 2 }],
  ['path', { d: 'M5 5v14c0 1 3 2 7 2s7-1 7-2V5' }],
  ['path', { d: 'M5 9c0 1 3 2 7 2s7-1 7-2' }],
]

/**
 * A can.
 */
export const Can = createAnimatedIcon({ name: 'Can', iconNode, ...ownMotion })
