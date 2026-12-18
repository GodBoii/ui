import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/monitor-cloud/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['rect', { x: 2, y: 4, width: 20, height: 13, rx: 2 }],
  ['path', { d: 'M8 21h8' }],
  ['path', { d: 'M12 17v4' }],
  ['path', { d: 'M9.5 13.5A2.25 2.25 0 0 1 9.25 9A3 3 0 0 1 15 9.75A1.9 1.9 0 0 1 14.75 13.5z' }],
]

/**
 * A remote desktop.
 */
export const MonitorCloud = createAnimatedIcon({ name: 'MonitorCloud', iconNode, ...ownMotion })
