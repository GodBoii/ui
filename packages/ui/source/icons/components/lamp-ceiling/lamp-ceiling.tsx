import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/lamp-ceiling/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M12 2v5' }],
  ['path', { d: 'M6 14a6 6 0 0 1 12 0z' }],
  ['path', { d: 'M10 18a2 2 0 0 0 4 0' }],
]

/**
 * A ceiling lamp.
 */
export const LampCeiling = createAnimatedIcon({ name: 'LampCeiling', iconNode, ...ownMotion })
