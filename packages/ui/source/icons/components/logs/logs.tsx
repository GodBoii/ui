import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/logs/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M3 5h1M3 12h1M3 19h1' }],
  ['path', { d: 'M8 5h13' }],
  ['path', { d: 'M8 12h13' }],
  ['path', { d: 'M8 19h9' }],
]

/**
 * Log lines.
 */
export const Logs = createAnimatedIcon({ name: 'Logs', iconNode, ...ownMotion })
