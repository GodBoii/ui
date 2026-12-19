import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/layers-arrow-down/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M12 3l8 4-8 4-8-4z' }],
  ['path', { d: 'M4 11l8 4 8-4' }],
  ['path', { d: 'M4 15l8 4 3-1.5' }],
  ['path', { d: 'M19 14v8' }],
  ['path', { d: 'M16 19l3 3 3-3' }],
]

/**
 * Moves layers down.
 */
export const LayersArrowDown = createAnimatedIcon({
  name: 'LayersArrowDown',
  iconNode,
  ...ownMotion,
})
