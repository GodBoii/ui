import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/baby/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['circle', { cx: 12, cy: 6, r: 3 }],
  ['path', { d: 'M7 21l1-6-3-2' }],
  ['path', { d: 'M17 21l-1-6 3-2' }],
  ['path', { d: 'M8 15h8' }],
  ['path', { d: 'M8 11h8' }],
]

/**
 * A baby.
 */
export const Baby = createAnimatedIcon({ name: 'Baby', iconNode, ...ownMotion })
