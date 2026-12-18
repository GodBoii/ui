import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/ham/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M14 4a7 7 0 0 1 6 9c-1 4-6 7-10 6l-3 3-3-3 3-3c-1-4 2-9 7-12z' }],
  ['circle', { cx: 14, cy: 10, r: 2 }],
]

/**
 * A ham.
 */
export const Ham = createAnimatedIcon({ name: 'Ham', iconNode, ...ownMotion })
