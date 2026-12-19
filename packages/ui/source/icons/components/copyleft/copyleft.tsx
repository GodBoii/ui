import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/copyleft/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['circle', { cx: 12, cy: 12, r: 9 }],
  ['path', { d: 'M9.5 9.5a4 4 0 1 1 0 5' }],
]

/**
 * Copyleft.
 */
export const Copyleft = createAnimatedIcon({ name: 'Copyleft', iconNode, ...ownMotion })
