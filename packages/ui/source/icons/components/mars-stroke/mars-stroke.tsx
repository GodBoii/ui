import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/mars-stroke/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['circle', { cx: 10, cy: 14, r: 6 }],
  ['path', { d: 'M14.2 9.8 20 4' }],
  ['path', { d: 'M15 4h5v5' }],
  ['path', { d: 'M15 6l3 3' }],
]

/**
 * The male symbol with a stroke.
 */
export const MarsStroke = createAnimatedIcon({ name: 'MarsStroke', iconNode, ...ownMotion })
