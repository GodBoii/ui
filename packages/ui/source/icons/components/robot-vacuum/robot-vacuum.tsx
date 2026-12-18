import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/robot-vacuum/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['circle', { cx: 12, cy: 12, r: 9 }],
  ['circle', { cx: 12, cy: 12, r: 2 }],
  ['path', { d: 'M6 9h12' }],
]

/**
 * A robot vacuum.
 */
export const RobotVacuum = createAnimatedIcon({ name: 'RobotVacuum', iconNode, ...ownMotion })
