import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/message-circle-code/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M12 4a8.5 8.5 0 1 1-4.5 15.7L3 21l1.5-4A8.5 8.5 0 0 1 12 4z' }],
  ['path', { d: 'M10.5 10.25L8.25 12.5L10.5 14.75' }],
  ['path', { d: 'M13.5 10.25L15.75 12.5L13.5 14.75' }],
]

/**
 * Code in a message.
 */
export const MessageCircleCode = createAnimatedIcon({
  name: 'MessageCircleCode',
  iconNode,
  ...ownMotion,
})
