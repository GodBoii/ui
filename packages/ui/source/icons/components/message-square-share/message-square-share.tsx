import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/message-square-share/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M12 4H5a1 1 0 0 0-1 1v16l5-4h11a1 1 0 0 0 1-1v-4' }],
  ['path', { d: 'M15 9l6-6' }],
  ['path', { d: 'M16 3h5v5' }],
]

/**
 * Shares a message.
 */
export const MessageSquareShare = createAnimatedIcon({
  name: 'MessageSquareShare',
  iconNode,
  ...ownMotion,
})
