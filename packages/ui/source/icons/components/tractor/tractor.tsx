import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/tractor/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['circle', { cx: 7, cy: 16, r: 4 }],
  ['circle', { cx: 18, cy: 18, r: 2 }],
  ['path', { d: 'M3 12V5h7l2 7' }],
  ['path', { d: 'M12 12h8v6' }],
  ['path', { d: 'M16 12V8' }],
]

/**
 * A tractor.
 */
export const Tractor = createAnimatedIcon({ name: 'Tractor', iconNode, ...ownMotion })
