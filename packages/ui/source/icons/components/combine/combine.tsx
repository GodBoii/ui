import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/combine/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['rect', { x: 3, y: 3, width: 7, height: 7, rx: 1 }],
  ['rect', { x: 14, y: 14, width: 7, height: 7, rx: 1 }],
  ['path', { d: 'M14 6.5h3.5V10' }],
  ['path', { d: 'M10 17.5H6.5V14' }],
]

/**
 * Combines items.
 */
export const Combine = createAnimatedIcon({ name: 'Combine', iconNode, ...ownMotion })
