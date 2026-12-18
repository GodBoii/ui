import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/robot-arm/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M4 21h8' }],
  ['path', { d: 'M8 21v-4l2-6 6-4' }],
  ['path', { d: 'M18 7l3 2M18 7l2-3' }],
  ['circle', { cx: 16, cy: 7, r: 2 }],
]

/**
 * A robot arm.
 */
export const RobotArm = createAnimatedIcon({ name: 'RobotArm', iconNode, ...ownMotion })
