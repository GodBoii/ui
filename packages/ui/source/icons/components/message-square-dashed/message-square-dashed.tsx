import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/message-square-dashed/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M4 7V5a1 1 0 0 1 1-1h2' }],
  ['path', { d: 'M11 4h2' }],
  ['path', { d: 'M17 4h3a1 1 0 0 1 1 1v2' }],
  ['path', { d: 'M21 11v1' }],
  ['path', { d: 'M21 15v1a1 1 0 0 1-1 1h-2' }],
  ['path', { d: 'M14 17h-2' }],
  ['path', { d: 'M8 17.8 4 21v-3' }],
  ['path', { d: 'M4 11v2' }],
]

/**
 * A draft message.
 */
export const MessageSquareDashed = createAnimatedIcon({
  name: 'MessageSquareDashed',
  iconNode,
  ...ownMotion,
})
