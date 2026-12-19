import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/layout-grid-plus/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['rect', { x: 4, y: 4, width: 7, height: 7, rx: 1.5 }],
  ['rect', { x: 13, y: 4, width: 7, height: 7, rx: 1.5 }],
  ['rect', { x: 4, y: 13, width: 7, height: 7, rx: 1.5 }],
  ['path', { d: 'M16.5 13.1L16.5 19.9' }],
  ['path', { d: 'M13.1 16.5L19.9 16.5' }],
]

/**
 * Adds to a grid.
 */
export const LayoutGridPlus = createAnimatedIcon({ name: 'LayoutGridPlus', iconNode, ...ownMotion })
