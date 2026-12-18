import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/message-square-code/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M4 4h16a1 1 0 0 1 1 1v11a1 1 0 0 1-1 1H9l-5 4V5a1 1 0 0 1 0-1z' }],
  ['path', { d: 'M11 8.25L8.75 10.5L11 12.75' }],
  ['path', { d: 'M14 8.25L16.25 10.5L14 12.75' }],
]

/**
 * Code in a message.
 */
export const MessageSquareCode = createAnimatedIcon({
  name: 'MessageSquareCode',
  iconNode,
  ...ownMotion,
})
