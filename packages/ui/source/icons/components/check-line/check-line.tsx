import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/check-line/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M5 11l4 4 10-10' }],
  ['path', { d: 'M4 20h16' }],
]

/**
 * A check above a line.
 */
export const CheckLine = createAnimatedIcon({ name: 'CheckLine', iconNode, ...ownMotion })
