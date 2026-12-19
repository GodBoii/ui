import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/repeat-2/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M3 9V8a3 3 0 0 1 3-3h13' }],
  ['path', { d: 'M16 2l3 3-3 3' }],
  ['path', { d: 'M21 15v1a3 3 0 0 1-3 3H5' }],
  ['path', { d: 'M8 22l-3-3 3-3' }],
]

/**
 * Repeats.
 */
export const Repeat2 = createAnimatedIcon({ name: 'Repeat2', iconNode, ...ownMotion })
