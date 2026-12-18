import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/signal-high/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M4 20v-3' }],
  ['path', { d: 'M9 20v-7' }],
  ['path', { d: 'M14 20V9' }],
  ['path', { d: 'M19 20h.01' }],
]

/**
 * A high signal.
 */
export const SignalHigh = createAnimatedIcon({ name: 'SignalHigh', iconNode, ...ownMotion })
