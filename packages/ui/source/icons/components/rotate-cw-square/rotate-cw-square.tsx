import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/rotate-cw-square/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M20 12a8 8 0 1 1-2.5-5.8' }],
  ['path', { d: 'M20 4v4.5h-4.5' }],
  ['rect', { x: 9, y: 9, width: 6, height: 6, rx: 1 }],
]

/**
 * Rotates an object clockwise.
 */
export const RotateCwSquare = createAnimatedIcon({ name: 'RotateCwSquare', iconNode, ...ownMotion })
