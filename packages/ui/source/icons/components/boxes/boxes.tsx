import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/boxes/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['rect', { x: 3, y: 13, width: 8, height: 8, rx: 1 }],
  ['rect', { x: 13, y: 13, width: 8, height: 8, rx: 1 }],
  ['rect', { x: 8, y: 3, width: 8, height: 8, rx: 1 }],
]

/**
 * Several boxes.
 */
export const Boxes = createAnimatedIcon({ name: 'Boxes', iconNode, ...ownMotion })
