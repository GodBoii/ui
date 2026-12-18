import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/cigarette/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['rect', { x: 2, y: 13, width: 20, height: 4, rx: 1 }],
  ['path', { d: 'M16 13v4' }],
  ['path', { d: 'M18 9c0-2 3-2 3-4s-2-2-2-3' }],
]

/**
 * A cigarette.
 */
export const Cigarette = createAnimatedIcon({ name: 'Cigarette', iconNode, ...ownMotion })
