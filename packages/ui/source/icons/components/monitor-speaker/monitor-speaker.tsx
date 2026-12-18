import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/monitor-speaker/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['rect', { x: 2, y: 4, width: 13, height: 10, rx: 2 }],
  ['rect', { x: 17, y: 9, width: 5, height: 12, rx: 1.5 }],
  ['path', { d: 'M6 21h5' }],
  ['path', { d: 'M8.5 14v7' }],
  ['circle', { cx: 19.5, cy: 16.5, r: 1 }],
]

/**
 * A computer with a speaker.
 */
export const MonitorSpeaker = createAnimatedIcon({ name: 'MonitorSpeaker', iconNode, ...ownMotion })
