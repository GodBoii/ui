import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/rows-2-plus-bottom/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M17 15.6L17 20.4' }],
  ['path', { d: 'M14.6 18L19.4 18' }],
  ['path', { d: 'M21 12V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h7' }],
  ['path', { d: 'M3 12h18' }],
]

/**
 * Adds a row below.
 */
export const Rows2PlusBottom = createAnimatedIcon({
  name: 'Rows2PlusBottom',
  iconNode,
  ...ownMotion,
})
