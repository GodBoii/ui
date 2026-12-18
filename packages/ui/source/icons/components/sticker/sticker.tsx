import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/sticker/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M5 3h14a2 2 0 0 1 2 2v9l-7 7H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z' }],
  ['path', { d: 'M14 21v-5a2 2 0 0 1 2-2h5' }],
  ['path', { d: 'M8 13a4 4 0 0 0 6 0' }],
]

/**
 * A sticker.
 */
export const Sticker = createAnimatedIcon({ name: 'Sticker', iconNode, ...ownMotion })
