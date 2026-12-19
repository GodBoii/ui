import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/alarm-smoke/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M3 4h18v3a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3z' }],
  ['path', { d: 'M8 14c0 2-2 2-2 4s2 2 2 4' }],
  ['path', { d: 'M12 14c0 2-2 2-2 4s2 2 2 4' }],
  ['path', { d: 'M16 14c0 2-2 2-2 4s2 2 2 4' }],
]

/**
 * A smoke alarm.
 */
export const AlarmSmoke = createAnimatedIcon({ name: 'AlarmSmoke', iconNode, ...ownMotion })
