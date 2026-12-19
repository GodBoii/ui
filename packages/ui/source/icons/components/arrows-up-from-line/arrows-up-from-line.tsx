import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/arrows-up-from-line/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M4 21h16' }],
  ['path', { d: 'M8 17V5' }],
  ['path', { d: 'M5 8l3-3 3 3' }],
  ['path', { d: 'M16 17V5' }],
  ['path', { d: 'M13 8l3-3 3 3' }],
]

/**
 * Things that rise from a line.
 */
export const ArrowsUpFromLine = createAnimatedIcon({
  name: 'ArrowsUpFromLine',
  iconNode,
  ...ownMotion,
})
