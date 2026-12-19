import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/radio-receiver/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['rect', { x: 2, y: 7, width: 20, height: 12, rx: 2 }],
  ['circle', { cx: 16, cy: 13, r: 3 }],
  ['path', { d: 'M6 11h4M6 15h4' }],
  ['path', { d: 'M7 7l9-4' }],
]

/**
 * A radio receiver.
 */
export const RadioReceiver = createAnimatedIcon({ name: 'RadioReceiver', iconNode, ...ownMotion })
