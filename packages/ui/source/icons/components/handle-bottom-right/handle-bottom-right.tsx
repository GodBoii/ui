import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/handle-bottom-right/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M21 11L11 21' }],
  ['path', { d: 'M21 17l-4 4' }],
]

/**
 * A resize handle.
 */
export const HandleBottomRight = createAnimatedIcon({
  name: 'HandleBottomRight',
  iconNode,
  ...ownMotion,
})
