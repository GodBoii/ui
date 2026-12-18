import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/whistle/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M14 9h7v4h-6' }],
  ['path', { d: 'M3 6h8' }],
  ['circle', { cx: 9, cy: 14, r: 6 }],
  ['circle', { cx: 9, cy: 14, r: 1.5 }],
]

/**
 * A whistle.
 */
export const Whistle = createAnimatedIcon({ name: 'Whistle', iconNode, ...ownMotion })
