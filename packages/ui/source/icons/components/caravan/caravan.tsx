import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/caravan/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['rect', { x: 2, y: 5, width: 16, height: 12, rx: 2 }],
  ['rect', { x: 5, y: 8, width: 5, height: 4, rx: 1 }],
  ['path', { d: 'M18 17h4' }],
  ['path', { d: 'M13 8v9' }],
  ['circle', { cx: 8, cy: 18, r: 2 }],
]

/**
 * A caravan.
 */
export const Caravan = createAnimatedIcon({ name: 'Caravan', iconNode, ...ownMotion })
