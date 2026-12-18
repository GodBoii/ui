import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/monitor-pc/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['rect', { x: 2, y: 4, width: 13, height: 10, rx: 2 }],
  ['rect', { x: 17, y: 4, width: 5, height: 17, rx: 1.5 }],
  ['path', { d: 'M6 21h5' }],
  ['path', { d: 'M8.5 14v7' }],
  ['path', { d: 'M19.5 8h.01' }],
]

/**
 * A desktop computer.
 */
export const MonitorPc = createAnimatedIcon({ name: 'MonitorPc', iconNode, ...ownMotion })
