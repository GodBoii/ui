import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/case-lower/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['circle', { cx: 7, cy: 15, r: 3.5 }],
  ['circle', { cx: 17, cy: 15, r: 3.5 }],
  ['path', { d: 'M10.5 11.5V19' }],
  ['path', { d: 'M13.5 8v11' }],
]

/**
 * Lowercase text.
 */
export const CaseLower = createAnimatedIcon({ name: 'CaseLower', iconNode, ...ownMotion })
