import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/layout-template/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['rect', { x: 3, y: 3, width: 18, height: 7, rx: 1 }],
  ['rect', { x: 3, y: 14, width: 9, height: 7, rx: 1 }],
  ['rect', { x: 16, y: 14, width: 5, height: 7, rx: 1 }],
]

/**
 * A page template.
 */
export const LayoutTemplate = createAnimatedIcon({ name: 'LayoutTemplate', iconNode, ...ownMotion })
