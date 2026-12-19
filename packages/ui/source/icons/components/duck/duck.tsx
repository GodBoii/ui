import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/duck/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M3 13c0 4 3 7 8 7h3c4 0 7-3 6-7h-6V9a4 4 0 0 0-8 0v4z' }],
  ['path', { d: 'M10 8h.01' }],
  ['path', { d: 'M14 7h4l-2 2' }],
]

/**
 * A duck.
 */
export const Duck = createAnimatedIcon({ name: 'Duck', iconNode, ...ownMotion })
