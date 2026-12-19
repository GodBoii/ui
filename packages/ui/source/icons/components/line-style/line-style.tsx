import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/line-style/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M3 6h18' }],
  ['path', { d: 'M3 12h4M10 12h4M17 12h4' }],
  ['path', { d: 'M3 18h.01M8 18h.01M13 18h.01M18 18h.01' }],
]

/**
 * Styles of a line.
 */
export const LineStyle = createAnimatedIcon({ name: 'LineStyle', iconNode, ...ownMotion })
