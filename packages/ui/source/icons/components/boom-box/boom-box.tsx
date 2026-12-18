import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/boom-box/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['rect', { x: 2, y: 8, width: 20, height: 12, rx: 2 }],
  ['path', { d: 'M6 8V5a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v3' }],
  ['path', { d: 'M11 11h2' }],
  ['circle', { cx: 7, cy: 14, r: 2.5 }],
  ['circle', { cx: 17, cy: 14, r: 2.5 }],
]

/**
 * A boom box.
 */
export const BoomBox = createAnimatedIcon({ name: 'BoomBox', iconNode, ...ownMotion })
