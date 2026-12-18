import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/turtle/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M3 16a8 8 0 0 1 16 0z' }],
  ['path', { d: 'M19 14h2a1 1 0 0 0 1-1v-1a2 2 0 0 0-3-1' }],
  ['path', { d: 'M5 16v3M17 16v3' }],
  ['path', { d: 'M7 11l3 2 4-2' }],
]

/**
 * A turtle.
 */
export const Turtle = createAnimatedIcon({ name: 'Turtle', iconNode, ...ownMotion })
