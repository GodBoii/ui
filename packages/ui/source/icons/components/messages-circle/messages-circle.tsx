import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/messages-circle/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M10 3a7 7 0 1 1-3.7 12.9L3 17l1-3.3A7 7 0 0 1 10 3z' }],
  ['path', { d: 'M17.5 9.5a6 6 0 0 1-3 11L21 21l-1-3a6 6 0 0 0-2.5-8.5' }],
]

/**
 * A conversation.
 */
export const MessagesCircle = createAnimatedIcon({ name: 'MessagesCircle', iconNode, ...ownMotion })
