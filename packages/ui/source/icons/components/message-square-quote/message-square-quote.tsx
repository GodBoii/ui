import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/message-square-quote/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M4 4h16a1 1 0 0 1 1 1v11a1 1 0 0 1-1 1H9l-5 4V5a1 1 0 0 1 0-1z' }],
  ['path', { d: 'M8 8h3v3a2 2 0 0 1-2 2' }],
  ['path', { d: 'M14 8h3v3a2 2 0 0 1-2 2' }],
]

/**
 * A quoted message.
 */
export const MessageSquareQuote = createAnimatedIcon({
  name: 'MessageSquareQuote',
  iconNode,
  ...ownMotion,
})
