import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/venus/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['circle', { cx: 12, cy: 9, r: 6 }],
  ['path', { d: 'M12 15v7' }],
  ['path', { d: 'M9 19h6' }],
]

/**
 * The female symbol.
 */
export const Venus = createAnimatedIcon({ name: 'Venus', iconNode, ...ownMotion })
