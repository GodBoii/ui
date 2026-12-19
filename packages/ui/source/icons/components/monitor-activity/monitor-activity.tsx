import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/monitor-activity/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['rect', { x: 2, y: 4, width: 20, height: 13, rx: 2 }],
  ['path', { d: 'M8 21h8' }],
  ['path', { d: 'M12 17v4' }],
  ['path', { d: 'M7.05 10.5L9.25 10.5L10.9 6.1L13.1 14.9L14.75 10.5L16.95 10.5' }],
]

/**
 * Monitors activity.
 */
export const MonitorActivity = createAnimatedIcon({
  name: 'MonitorActivity',
  iconNode,
  ...ownMotion,
})
