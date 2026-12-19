import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/message-square-dot/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M14 4H5a1 1 0 0 0-1 1v16l5-4h11a1 1 0 0 0 1-1v-5' }],
  ['circle', { cx: 19, cy: 5, r: 2.5 }],
]

/**
 * An unread message.
 */
export const MessageSquareDot = createAnimatedIcon({
  name: 'MessageSquareDot',
  iconNode,
  ...ownMotion,
})
