import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/bowling/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['circle', { cx: 9, cy: 13, r: 7 }],
  ['path', { d: 'M7 10h.01M10 9h.01M9 12h.01' }],
  ['path', { d: 'M18 3c-1 0-2 1-2 2s1 2 1 3-1 2-1 4 1 4 2 4 2-2 2-4-1-3-1-4 1-2 1-3-1-2-2-2z' }],
]

/**
 * Bowling.
 */
export const Bowling = createAnimatedIcon({ name: 'Bowling', iconNode, ...ownMotion })
