import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/stroke-width/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M3 5h18' }],
  ['rect', { x: 3, y: 9.5, width: 18, height: 3, rx: 1.5 }],
  ['rect', { x: 3, y: 16, width: 18, height: 5, rx: 2.5 }],
]

/**
 * The weight of a line.
 */
export const StrokeWidth = createAnimatedIcon({ name: 'StrokeWidth', iconNode, ...ownMotion })
