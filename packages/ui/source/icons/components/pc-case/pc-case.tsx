import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/pc-case/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['rect', { x: 6, y: 2, width: 12, height: 20, rx: 2 }],
  ['path', { d: 'M10 6h4M10 10h4' }],
  ['circle', { cx: 12, cy: 16, r: 2 }],
]

/**
 * A computer case.
 */
export const PcCase = createAnimatedIcon({ name: 'PcCase', iconNode, ...ownMotion })
