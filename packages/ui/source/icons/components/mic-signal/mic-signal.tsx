import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/mic-signal/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['rect', { x: 7, y: 5, width: 6, height: 10, rx: 3 }],
  ['path', { d: 'M3 12a7 7 0 0 0 14 0' }],
  ['path', { d: 'M10 19v2' }],
  ['path', { d: 'M17 4a4 4 0 0 1 0 6' }],
  ['path', { d: 'M19.5 2a7 7 0 0 1 0 10' }],
]

/**
 * A microphone with signal.
 */
export const MicSignal = createAnimatedIcon({ name: 'MicSignal', iconNode, ...ownMotion })
