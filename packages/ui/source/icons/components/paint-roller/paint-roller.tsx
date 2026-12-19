import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/paint-roller/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['rect', { x: 3, y: 3, width: 16, height: 5, rx: 1 }],
  ['rect', { x: 10, y: 14, width: 4, height: 7, rx: 1 }],
  ['path', { d: 'M19 5.5h2V11h-9v3' }],
]

/**
 * A paint roller.
 */
export const PaintRoller = createAnimatedIcon({ name: 'PaintRoller', iconNode, ...ownMotion })
