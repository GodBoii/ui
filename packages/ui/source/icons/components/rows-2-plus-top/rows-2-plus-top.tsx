import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/rows-2-plus-top/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M17 3.6L17 8.4' }],
  ['path', { d: 'M14.6 6L19.4 6' }],
  ['path', { d: 'M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h7' }],
  ['path', { d: 'M3 12h18' }],
]

/**
 * Adds a row above.
 */
export const Rows2PlusTop = createAnimatedIcon({ name: 'Rows2PlusTop', iconNode, ...ownMotion })
