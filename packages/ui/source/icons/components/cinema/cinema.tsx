import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/cinema/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['rect', { x: 3, y: 8, width: 18, height: 13, rx: 2 }],
  ['path', { d: 'M8 3l4 5 4-5' }],
  ['path', { d: 'M10 12v5l4-2.5z' }],
]

/**
 * A cinema.
 */
export const Cinema = createAnimatedIcon({ name: 'Cinema', iconNode, ...ownMotion })
