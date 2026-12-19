import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/toilet/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M7 3h5v8H7z' }],
  ['path', { d: 'M4 11h16a8 8 0 0 1-8 8H8z' }],
  ['path', { d: 'M9 19l-1 2h8l-1-2' }],
]

/**
 * A toilet.
 */
export const Toilet = createAnimatedIcon({ name: 'Toilet', iconNode, ...ownMotion })
