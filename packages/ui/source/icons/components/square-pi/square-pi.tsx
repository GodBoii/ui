import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/square-pi/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M8.15 9.25L15.85 9.25' }],
  ['path', { d: 'M10.35 9.25L10.35 15.85' }],
  ['path', { d: 'M13.65 9.25L13.65 13.65A1.1 1.1 0 0 0 14.75 14.75' }],
  ['rect', { x: 3, y: 3, width: 18, height: 18, rx: 2 }],
]

/**
 * Pi in a square.
 */
export const SquarePi = createAnimatedIcon({ name: 'SquarePi', iconNode, ...ownMotion })
