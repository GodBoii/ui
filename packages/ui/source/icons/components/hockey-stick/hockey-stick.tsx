import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/hockey-stick/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M8 3l4 15h8v3H9l-1-3' }],
  ['circle', { cx: 5, cy: 19, r: 2 }],
]

/**
 * A hockey stick.
 */
export const HockeyStick = createAnimatedIcon({ name: 'HockeyStick', iconNode, ...ownMotion })
