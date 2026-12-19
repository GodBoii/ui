import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/binoculars/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['circle', { cx: 6.5, cy: 16, r: 3.5 }],
  ['circle', { cx: 17.5, cy: 16, r: 3.5 }],
  ['path', { d: 'M3 16V8a3 3 0 0 1 6 0' }],
  ['path', { d: 'M15 8a3 3 0 0 1 6 0v8' }],
  ['path', { d: 'M10 14h4' }],
]

/**
 * Binoculars.
 */
export const Binoculars = createAnimatedIcon({ name: 'Binoculars', iconNode, ...ownMotion })
