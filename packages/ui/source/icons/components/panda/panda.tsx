import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/panda/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['circle', { cx: 12, cy: 13, r: 8 }],
  ['circle', { cx: 6, cy: 6, r: 2.5 }],
  ['circle', { cx: 18, cy: 6, r: 2.5 }],
  ['path', { d: 'M9 12h.01M15 12h.01' }],
  ['path', { d: 'M11 16h2' }],
]

/**
 * A panda.
 */
export const Panda = createAnimatedIcon({ name: 'Panda', iconNode, ...ownMotion })
