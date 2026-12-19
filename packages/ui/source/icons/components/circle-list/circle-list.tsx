import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/circle-list/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['circle', { cx: 12, cy: 12, r: 9 }],
  ['path', { d: 'M10.5 9h5' }],
  ['path', { d: 'M10.5 12h5' }],
  ['path', { d: 'M10.5 15h5' }],
  ['path', { d: 'M8 9h.01' }],
  ['path', { d: 'M8 12h.01' }],
  ['path', { d: 'M8 15h.01' }],
]

/**
 * A list in a circle.
 */
export const CircleList = createAnimatedIcon({ name: 'CircleList', iconNode, ...ownMotion })
