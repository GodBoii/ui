import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/layout-freeform/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['rect', { x: 3, y: 3, width: 8, height: 6, rx: 1 }],
  ['rect', { x: 15, y: 3, width: 6, height: 9, rx: 1 }],
  ['rect', { x: 3, y: 13, width: 9, height: 8, rx: 1 }],
  ['circle', { cx: 17.5, cy: 17.5, r: 3.5 }],
]

/**
 * Items placed freely.
 */
export const LayoutFreeform = createAnimatedIcon({ name: 'LayoutFreeform', iconNode, ...ownMotion })
