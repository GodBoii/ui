import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/blocks/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['rect', { x: 3, y: 13, width: 8, height: 8, rx: 1 }],
  ['rect', { x: 13, y: 13, width: 8, height: 8, rx: 1 }],
  ['rect', { x: 13, y: 3, width: 8, height: 8, rx: 1 }],
  ['path', { d: 'M3 8h8V5' }],
]

/**
 * Building blocks.
 */
export const Blocks = createAnimatedIcon({ name: 'Blocks', iconNode, ...ownMotion })
