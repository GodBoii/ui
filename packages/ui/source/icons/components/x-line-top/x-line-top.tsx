import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/x-line-top/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M4 4h16' }],
  ['path', { d: 'M7 9l10 10M17 9L7 19' }],
]

/**
 * A cross under a line.
 */
export const XLineTop = createAnimatedIcon({ name: 'XLineTop', iconNode, ...ownMotion })
