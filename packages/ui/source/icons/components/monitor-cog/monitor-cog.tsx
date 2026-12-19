import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/monitor-cog/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['rect', { x: 2, y: 4, width: 20, height: 13, rx: 2 }],
  ['path', { d: 'M8 21h8' }],
  ['path', { d: 'M12 17v4' }],
  ['path', { d: 'M12 8.7L12 7.08M12 12.3L12 13.92M10.2 10.5L8.58 10.5M13.8 10.5L15.42 10.5' }],
  ['circle', { cx: 12, cy: 10.5, r: 1.8 }],
]

/**
 * Display settings.
 */
export const MonitorCog = createAnimatedIcon({ name: 'MonitorCog', iconNode, ...ownMotion })
