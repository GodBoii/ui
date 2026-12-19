import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/transgender/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['circle', { cx: 12, cy: 14, r: 5 }],
  ['path', { d: 'M12 9V2' }],
  ['path', { d: 'M9 5h6' }],
  ['path', { d: 'M12 19v3M10 21h4' }],
]

/**
 * The transgender symbol.
 */
export const Transgender = createAnimatedIcon({ name: 'Transgender', iconNode, ...ownMotion })
