import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/square-pilcrow/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M11.45 7.6L11.45 16.4' }],
  ['path', { d: 'M14.2 7.6L14.2 16.4' }],
  ['path', { d: 'M16.4 7.6L10.35 7.6A2.75 2.75 0 0 0 10.35 13.1L11.45 13.1' }],
  ['rect', { x: 3, y: 3, width: 18, height: 18, rx: 2 }],
]

/**
 * A paragraph mark in a square.
 */
export const SquarePilcrow = createAnimatedIcon({ name: 'SquarePilcrow', iconNode, ...ownMotion })
