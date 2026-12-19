import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/lighthouse/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M10 4h4l1 3H9z' }],
  ['path', { d: 'M9 7l-2 14h10L15 7' }],
  ['path', { d: 'M12 2v2' }],
  ['path', { d: 'M8 13h8' }],
  ['path', { d: 'M3 6l3 1M21 6l-3 1' }],
]

/**
 * A lighthouse.
 */
export const Lighthouse = createAnimatedIcon({ name: 'Lighthouse', iconNode, ...ownMotion })
