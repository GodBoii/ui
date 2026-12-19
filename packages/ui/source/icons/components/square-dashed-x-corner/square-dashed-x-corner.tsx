import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/square-dashed-x-corner/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M5 3a2 2 0 0 0-2 2' }],
  ['path', { d: 'M9 3h1' }],
  ['path', { d: 'M14 3h1' }],
  ['path', { d: 'M19 3a2 2 0 0 1 2 2' }],
  ['path', { d: 'M21 9v1' }],
  ['path', { d: 'M9 21h1' }],
  ['path', { d: 'M5 21a2 2 0 0 1-2-2' }],
  ['path', { d: 'M3 14v1' }],
  ['path', { d: 'M3 9v1' }],
  ['path', { d: 'M16 16l5 5' }],
  ['path', { d: 'M21 16l-5 5' }],
]

/**
 * Removes a selection.
 */
export const SquareDashedXCorner = createAnimatedIcon({
  name: 'SquareDashedXCorner',
  iconNode,
  ...ownMotion,
})
