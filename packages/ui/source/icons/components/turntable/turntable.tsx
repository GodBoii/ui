import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/turntable/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['rect', { x: 2, y: 3, width: 20, height: 18, rx: 2 }],
  ['circle', { cx: 10, cy: 12, r: 5 }],
  ['circle', { cx: 10, cy: 12, r: 1 }],
  ['path', { d: 'M18 6v9l-3 3' }],
]

/**
 * A turntable.
 */
export const Turntable = createAnimatedIcon({ name: 'Turntable', iconNode, ...ownMotion })
