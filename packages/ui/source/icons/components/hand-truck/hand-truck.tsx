import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/hand-truck/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M6 3h2l3 14' }],
  ['path', { d: 'M14.5 18.5 21 17' }],
  ['circle', { cx: 12.5, cy: 19, r: 2 }],
  ['rect', { x: 11, y: 6, width: 8, height: 7, rx: 1 }],
]

/**
 * A hand truck with a box.
 */
export const HandTruck = createAnimatedIcon({ name: 'HandTruck', iconNode, ...ownMotion })
