import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/boxes-linked/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['rect', { x: 3, y: 3, width: 7, height: 7, rx: 1 }],
  ['rect', { x: 14, y: 14, width: 7, height: 7, rx: 1 }],
  ['path', { d: 'M10 6.5h4a3 3 0 0 1 3 3V14' }],
]

/**
 * Linked boxes.
 */
export const BoxesLinked = createAnimatedIcon({ name: 'BoxesLinked', iconNode, ...ownMotion })
