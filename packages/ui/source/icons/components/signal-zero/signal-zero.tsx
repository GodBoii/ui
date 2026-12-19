import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/signal-zero/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M4 20h.01' }],
  ['path', { d: 'M9 20h.01' }],
  ['path', { d: 'M14 20h.01' }],
  ['path', { d: 'M19 20h.01' }],
]

/**
 * No signal.
 */
export const SignalZero = createAnimatedIcon({ name: 'SignalZero', iconNode, ...ownMotion })
