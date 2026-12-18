import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/tangent/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['circle', { cx: 9, cy: 15, r: 6 }],
  ['path', { d: 'M3 3l18 6' }],
  ['path', { d: 'M14 6.5h.01' }],
]

/**
 * A tangent.
 */
export const Tangent = createAnimatedIcon({ name: 'Tangent', iconNode, ...ownMotion })
