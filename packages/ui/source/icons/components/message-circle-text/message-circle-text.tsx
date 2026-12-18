import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/message-circle-text/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M12 4a8.5 8.5 0 1 1-4.5 15.7L3 21l1.5-4A8.5 8.5 0 0 1 12 4z' }],
  ['path', { d: 'M8 10.5h8' }],
  ['path', { d: 'M8 14h5' }],
]

/**
 * A text message.
 */
export const MessageCircleText = createAnimatedIcon({
  name: 'MessageCircleText',
  iconNode,
  ...ownMotion,
})
