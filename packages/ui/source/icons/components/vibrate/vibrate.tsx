import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/vibrate/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['rect', { x: 8, y: 4, width: 8, height: 16, rx: 2 }],
  ['path', { d: 'M4 8v8' }],
  ['path', { d: 'M20 8v8' }],
  ['path', { d: 'M1.5 10v4' }],
  ['path', { d: 'M22.5 10v4' }],
]

/**
 * A phone that vibrates.
 */
export const Vibrate = createAnimatedIcon({ name: 'Vibrate', iconNode, ...ownMotion })
