import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/monitor-dot/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M14 4H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-5' }],
  ['path', { d: 'M8 21h8' }],
  ['path', { d: 'M12 17v4' }],
  ['circle', { cx: 19.5, cy: 5.5, r: 2.5 }],
]

/**
 * A screen with news.
 */
export const MonitorDot = createAnimatedIcon({ name: 'MonitorDot', iconNode, ...ownMotion })
