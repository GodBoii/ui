import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/key-square/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['rect', { x: 3, y: 3, width: 18, height: 18, rx: 2 }],
  ['circle', { cx: 10, cy: 14, r: 2.5 }],
  ['path', { d: 'M11.8 12.2L16 8' }],
  ['path', { d: 'M14.5 9.5l1.5 1.5' }],
]

/**
 * A key in a square.
 */
export const KeySquare = createAnimatedIcon({ name: 'KeySquare', iconNode, ...ownMotion })
