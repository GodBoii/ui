import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/move-3d/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M5 3v16h16' }],
  ['path', { d: 'M5 19l6-6' }],
  ['path', { d: 'M2 6l3-3 3 3' }],
  ['path', { d: 'M18 16l3 3-3 3' }],
  ['path', { d: 'M8 13h3v3' }],
]

/**
 * Moves in three dimensions.
 */
export const Move3d = createAnimatedIcon({ name: 'Move3d', iconNode, ...ownMotion })
